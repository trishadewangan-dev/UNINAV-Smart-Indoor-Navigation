import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Navigation, Trash2, MapPin, ArrowRight } from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';

export const FavouritesPage: React.FC = () => {
  const { favourites, toggleFavourite } = useCampusData();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-current" />
            Saved Favourite Destinations
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Quick-access shortcuts to your frequently visited lecture halls, research studios, and meeting spaces.
          </p>
        </div>
      </div>

      {favourites.length === 0 ? (
        <div className="bg-white dark:bg-[#1C2B23] p-12 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] text-center space-y-3">
          <Heart className="w-12 h-12 text-[#718078] mx-auto opacity-40" />
          <h3 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">
            No saved favourites yet
          </h3>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] max-w-sm mx-auto">
            Click the heart button on any room card or in the Indoor Navigator to save destinations here.
          </p>
          <button
            onClick={() => navigate('/directory')}
            className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition shadow"
          >
            Browse Campus Directory
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favourites.map((fav) => (
            <div
              key={fav.id}
              className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#10B981] bg-[#DCEFE4] dark:bg-[#142D24] px-2 py-0.5 rounded-md">
                    {fav.category}
                  </span>
                  <button
                    onClick={() =>
                      toggleFavourite(
                        fav.locationId,
                        fav.name,
                        fav.category,
                        fav.buildingName,
                        fav.floorName
                      )
                    }
                    className="p-1 rounded text-rose-500 hover:text-rose-700"
                    title="Remove Favourite"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                  {fav.name}
                </h3>
                <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
                  {fav.buildingName} • {fav.floorName}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between">
                <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC]">
                  Saved {fav.addedAt}
                </span>
                <button
                  onClick={() => navigate(`/navigator?target=${fav.locationId}`)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
