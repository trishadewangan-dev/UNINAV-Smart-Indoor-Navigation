import {
  NavigationNode,
  NavigationEdge,
  Floor,
  RoutePreference,
  RouteResult,
  TurnInstruction,
} from '../types';

interface GraphAdjacency {
  [nodeId: string]: {
    edge: NavigationEdge;
    neighborId: string;
    effectiveWeight: number;
  }[];
}

export function buildAdjacencyList(
  edges: NavigationEdge[],
  nodes: NavigationNode[],
  preference: RoutePreference
): GraphAdjacency {
  const adj: GraphAdjacency = {};

  for (const node of nodes) {
    adj[node.id] = [];
  }

  for (const edge of edges) {
    // If wheelchair route is chosen, reject non-accessible edges or stairs
    if (preference === 'wheelchair') {
      if (!edge.isAccessible || edge.isStairs) {
        continue; // strictly unusable for wheelchair
      }
    }

    // If edge is completely blocked
    if (edge.crowdLevel === 'blocked') {
      continue;
    }

    let weight = edge.distance;

    switch (preference) {
      case 'shortest':
        // Pure physical distance
        weight = edge.distance;
        break;

      case 'fastest':
        // Stair ascent takes longer than flat walking; elevators take wait time
        if (edge.isStairs) {
          weight = edge.distance * 1.8;
        } else if (edge.isElevator) {
          weight = edge.distance * 1.1 + 8; // wait time penalty
        } else {
          weight = edge.distance;
        }
        break;

      case 'less_crowded':
        // Heavily weight crowdScore (1-10)
        // High crowd penalty
        const crowdMultiplier =
          edge.crowdLevel === 'high' ? 4.5 : edge.crowdLevel === 'moderate' ? 2.2 : 1.0;
        weight = edge.distance * crowdMultiplier + (edge.crowdScore || 1) * 3;
        break;

      case 'wheelchair':
        // Prefers elevators and smooth flat ramps
        if (edge.isElevator) {
          weight = edge.distance * 0.9;
        } else {
          weight = edge.distance;
        }
        break;
    }

    if (!adj[edge.sourceNodeId]) adj[edge.sourceNodeId] = [];
    if (!adj[edge.targetNodeId]) adj[edge.targetNodeId] = [];

    adj[edge.sourceNodeId].push({
      edge,
      neighborId: edge.targetNodeId,
      effectiveWeight: weight,
    });

    adj[edge.targetNodeId].push({
      edge,
      neighborId: edge.sourceNodeId,
      effectiveWeight: weight,
    });
  }

  return adj;
}

// A* and Dijkstra Hybrid Pathfinding Algorithm
export function findPath(
  startNodeId: string,
  targetNodeId: string,
  nodes: NavigationNode[],
  edges: NavigationEdge[],
  floors: Floor[],
  preference: RoutePreference = 'shortest'
): RouteResult | null {
  if (startNodeId === targetNodeId) {
    const node = nodes.find((n) => n.id === startNodeId);
    if (!node) return null;
    return {
      pathNodeIds: [startNodeId],
      pathNodes: [node],
      totalDistanceMeters: 0,
      estimatedMinutes: 0.2,
      instructions: [
        {
          stepIndex: 1,
          text: `You have already arrived at ${node.label}.`,
          textHi: `आप पहले से ही ${node.label} पर उपस्थित हैं।`,
          distanceMeters: 0,
          icon: 'arrival',
          floorId: node.floorId,
          floorName: getFloorName(node.floorId, floors),
          nodeId: node.id,
        },
      ],
      floorTransitions: [],
      routeExplanation: 'You are already at the target destination.',
      crowdScoreAverage: 1,
      preferenceUsed: preference,
    };
  }

  const nodeMap = new Map<string, NavigationNode>();
  for (const n of nodes) nodeMap.set(n.id, n);

  const targetNode = nodeMap.get(targetNodeId);
  if (!targetNode) return null;

  const adj = buildAdjacencyList(edges, nodes, preference);

  // Heuristic for A* (Euclidean distance if on same floor; floor diff cost if multi-floor)
  function heuristic(nodeId: string): number {
    const curr = nodeMap.get(nodeId);
    if (!curr || !targetNode) return 0;
    const sameFloor = curr.floorId === targetNode.floorId;
    const dx = (curr.x - targetNode.x) * 0.1;
    const dy = (curr.y - targetNode.y) * 0.1;
    const planarDist = Math.sqrt(dx * dx + dy * dy);
    return sameFloor ? planarDist : planarDist + 20;
  }

  // Priority Queue / Open Set for Dijkstra / A*
  const distances: Record<string, number> = {};
  const fScores: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const edgesUsed: Record<string, NavigationEdge> = {};
  const openSet = new Set<string>();

  for (const n of nodes) {
    distances[n.id] = Infinity;
    fScores[n.id] = Infinity;
    previous[n.id] = null;
  }

  distances[startNodeId] = 0;
  fScores[startNodeId] = heuristic(startNodeId);
  openSet.add(startNodeId);

  while (openSet.size > 0) {
    // Pick node in openSet with lowest fScore
    let current: string | null = null;
    let lowestF = Infinity;

    for (const nodeId of openSet) {
      if (fScores[nodeId] < lowestF) {
        lowestF = fScores[nodeId];
        current = nodeId;
      }
    }

    if (!current) break;
    if (current === targetNodeId) break; // Goal reached!

    openSet.delete(current);

    const neighbors = adj[current] || [];
    for (const { neighborId, effectiveWeight, edge } of neighbors) {
      const tentativeG = distances[current] + effectiveWeight;

      if (tentativeG < distances[neighborId]) {
        distances[neighborId] = tentativeG;
        fScores[neighborId] = tentativeG + heuristic(neighborId);
        previous[neighborId] = current;
        edgesUsed[neighborId] = edge;
        openSet.add(neighborId);
      }
    }
  }

  // If target is unreachable
  if (distances[targetNodeId] === Infinity) {
    return null;
  }

  // Reconstruct path
  const pathNodeIds: string[] = [];
  let curr: string | null = targetNodeId;

  while (curr) {
    pathNodeIds.unshift(curr);
    curr = previous[curr];
  }

  const pathNodes = pathNodeIds.map((id) => nodeMap.get(id)!).filter(Boolean);

  // Compute real physical distance and crowd stats
  let totalDistanceMeters = 0;
  let totalCrowdScore = 0;
  let edgeCount = 0;

  for (let i = 1; i < pathNodeIds.length; i++) {
    const edge = edgesUsed[pathNodeIds[i]];
    if (edge) {
      totalDistanceMeters += edge.distance;
      totalCrowdScore += edge.crowdScore || 1;
      edgeCount++;
    }
  }

  const crowdScoreAverage = edgeCount > 0 ? Number((totalCrowdScore / edgeCount).toFixed(1)) : 1;

  // Average human walking speed ~ 1.2 m/s = 72 m/min
  let estimatedMinutes = Math.max(0.5, Number((totalDistanceMeters / 65).toFixed(1)));
  if (preference === 'wheelchair') estimatedMinutes = Number((estimatedMinutes * 1.15).toFixed(1));

  // Identify floor transitions
  const floorTransitions: RouteResult['floorTransitions'] = [];
  for (let i = 0; i < pathNodes.length - 1; i++) {
    const a = pathNodes[i];
    const b = pathNodes[i + 1];
    if (a.floorId !== b.floorId) {
      const via = a.type === 'elevator' || b.type === 'elevator' ? 'elevator' : 'stairs';
      floorTransitions.push({
        fromFloorId: a.floorId,
        toFloorId: b.floorId,
        fromFloorName: getFloorName(a.floorId, floors),
        toFloorName: getFloorName(b.floorId, floors),
        via,
      });
    }
  }

  // Generate Turn-by-Turn Instructions
  const instructions = generateInstructions(pathNodes, edgesUsed, floors);

  // Route Explanation
  let routeExplanation = '';
  switch (preference) {
    case 'shortest':
      routeExplanation = `Calculated standard optimal route minimizing total travel distance (${totalDistanceMeters}m).`;
      break;
    case 'fastest':
      routeExplanation = `Fastest route prioritized flat corridors and direct transitions, avoiding delays.`;
      break;
    case 'less_crowded':
      routeExplanation = `Selected alternate quieter corridors with low foot traffic (avg congestion rating: ${crowdScoreAverage}/10).`;
      break;
    case 'wheelchair':
      routeExplanation = `Accessible route strictly filtered to step-free pathways, wide corridors, and automated elevators.`;
      break;
  }

  return {
    pathNodeIds,
    pathNodes,
    totalDistanceMeters: Math.round(totalDistanceMeters),
    estimatedMinutes,
    instructions,
    floorTransitions,
    routeExplanation,
    crowdScoreAverage,
    preferenceUsed: preference,
  };
}

function getFloorName(floorId: string, floors: Floor[]): string {
  const f = floors.find((fl) => fl.id === floorId);
  return f ? f.name : 'Current Floor';
}

function generateInstructions(
  pathNodes: NavigationNode[],
  edgesUsed: Record<string, NavigationEdge>,
  floors: Floor[]
): TurnInstruction[] {
  const instructions: TurnInstruction[] = [];
  if (pathNodes.length === 0) return instructions;

  // Step 1: Starting point
  const start = pathNodes[0];
  instructions.push({
    stepIndex: 1,
    text: `Start from ${start.label}.`,
    textHi: `${start.label} से प्रस्थान करें।`,
    distanceMeters: 0,
    icon: 'start',
    floorId: start.floorId,
    floorName: getFloorName(start.floorId, floors),
    nodeId: start.id,
  });

  for (let i = 1; i < pathNodes.length; i++) {
    const prev = pathNodes[i - 1];
    const curr = pathNodes[i];
    const edge = edgesUsed[curr.id];
    const dist = edge ? edge.distance : 5;
    const floorName = getFloorName(curr.floorId, floors);

    let icon: TurnInstruction['icon'] = 'straight';
    let text = `Walk ${dist}m towards ${curr.label}.`;
    let textHi = `${curr.label} की ओर ${dist} मीटर चलें।`;

    if (curr.floorId !== prev.floorId) {
      if (curr.type === 'elevator' || prev.type === 'elevator') {
        icon = 'elevator';
        text = `Take Elevator to ${floorName}.`;
        textHi = `लिफ्ट लेकर ${floorName} पर जाएं।`;
      } else {
        icon = 'stairs';
        text = `Take stairs to ${floorName}.`;
        textHi = `सीढ़ियों से ${floorName} पर जाएं।`;
      }
    } else if (curr.type === 'door') {
      icon = 'arrival';
      text = `Enter through ${curr.label}.`;
      textHi = `${curr.label} से प्रवेश करें।`;
    } else if (i === pathNodes.length - 1) {
      icon = 'arrival';
      text = `You have arrived at your destination: ${curr.label}.`;
      textHi = `आप अपने गंतव्य ${curr.label} पर पहुंच गए हैं।`;
    } else {
      // Direction angle check between prev, curr, and next
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0) {
          icon = 'turn-right';
          text = `Turn right along corridor to ${curr.label} (${dist}m).`;
          textHi = `दाईं ओर मुड़कर ${curr.label} की तरफ जाएं (${dist} मी)।`;
        } else {
          icon = 'turn-left';
          text = `Turn left along corridor to ${curr.label} (${dist}m).`;
          textHi = `बाईं ओर मुड़कर ${curr.label} की तरफ जाएं (${dist} मी)।`;
        }
      }
    }

    instructions.push({
      stepIndex: instructions.length + 1,
      text,
      textHi,
      distanceMeters: dist,
      icon,
      floorId: curr.floorId,
      floorName,
      nodeId: curr.id,
    });
  }

  return instructions;
}
