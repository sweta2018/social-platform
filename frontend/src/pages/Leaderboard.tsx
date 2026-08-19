import { useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const LEADERBOARD_DATA = [
  { id: 1, name: "Elena Rodriguez", username: "@elena_creates", avatar: "https://i.pravatar.cc/150?img=47", score: 124500, trend: "up" },
  { id: 2, name: "Marcus Chen", username: "@marcus_vfx", avatar: "https://i.pravatar.cc/150?img=11", score: 118200, trend: "up" },
  { id: 3, name: "Sarah Jenkins", username: "@sarahj_photo", avatar: "https://i.pravatar.cc/150?img=5", score: 105400, trend: "down" },
  { id: 4, name: "Lucas Silva", username: "@lucas_fit", avatar: "https://i.pravatar.cc/150?img=60", score: 98100, trend: "up" },
  { id: 5, name: "Aisha Patel", username: "@aisha_codes", avatar: "https://i.pravatar.cc/150?img=20", score: 95300, trend: "same" },
  { id: 6, name: "David Kim", username: "@dk_beats", avatar: "https://i.pravatar.cc/150?img=33", score: 87900, trend: "down" },
  { id: 7, name: "Mia Taylor", username: "@mia_travels", avatar: "https://i.pravatar.cc/150?img=44", score: 82000, trend: "up" },
  { id: 8, name: "James Wilson", username: "@jwilson_art", avatar: "https://i.pravatar.cc/150?img=15", score: 76500, trend: "up" },
  { id: 9, name: "Sofia Garcia", username: "@sofia_g", avatar: "https://i.pravatar.cc/150?img=9", score: 71200, trend: "down" },
  { id: 10, name: "Oliver Brown", username: "@oliver_b", avatar: "https://i.pravatar.cc/150?img=68", score: 68400, trend: "same" },
];

const TIME_FILTERS = ["This Week", "This Month", "All Time"];

export default function Leaderboard() {
  const [activeFilter, setActiveFilter] = useState("This Week");
  
  const topThree = [LEADERBOARD_DATA[1], LEADERBOARD_DATA[0], LEADERBOARD_DATA[2]]; // Order: 2, 1, 3 for podium
  const restOfList = LEADERBOARD_DATA.slice(3);

  const formatScore = (score: number) => {
    return new Intl.NumberFormat('en-US').format(score);
  };

  return (
    <div className="w-full flex flex-col gap-10 pb-10 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-100 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="relative z-10 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2 flex items-center justify-center md:justify-start gap-3">
            <Trophy className="text-yellow-500" size={32} />
            Global Rankings
          </h1>
          <p className="text-gray-500 font-medium">The most influential creators on Aether right now.</p>
        </div>

        <div className="relative z-10 flex items-center bg-gray-50 p-1.5 rounded-full border border-gray-200">
          {TIME_FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter 
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Podium Section */}
      <div className="flex justify-center items-end gap-2 md:gap-6 px-2 mt-8 md:mt-12 h-64 md:h-72">
        {topThree.map((user, index) => {
          const rank = index === 0 ? 2 : index === 1 ? 1 : 3;
          const isFirst = rank === 1;
          
          let podiumColor = "";
          let badgeColor = "";
          let height = "";
          
          if (rank === 1) {
            podiumColor = "bg-gradient-to-t from-yellow-300 via-yellow-100 to-yellow-50 border-t-4 border-yellow-400";
            badgeColor = "bg-yellow-400 text-yellow-900";
            height = "h-48 md:h-56";
          } else if (rank === 2) {
            podiumColor = "bg-gradient-to-t from-gray-300 via-gray-100 to-gray-50 border-t-4 border-gray-300";
            badgeColor = "bg-gray-300 text-gray-800";
            height = "h-36 md:h-44";
          } else {
            podiumColor = "bg-gradient-to-t from-orange-300 via-orange-100 to-orange-50 border-t-4 border-orange-300";
            badgeColor = "bg-orange-300 text-orange-900";
            height = "h-28 md:h-36";
          }

          return (
            <div key={user.id} className="flex flex-col items-center relative group w-28 md:w-40">
              
              {/* Crown for #1 */}
              {isFirst && (
                <div className="absolute -top-10 text-yellow-400 animate-bounce">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>
                </div>
              )}

              {/* Avatar & Info */}
              <div className={`flex flex-col items-center mb-4 transition-transform duration-300 ${isFirst ? '-translate-y-2 group-hover:-translate-y-4' : 'group-hover:-translate-y-2'}`}>
                <div className={`relative rounded-full p-1 bg-white shadow-xl ${isFirst ? 'w-24 h-24' : 'w-16 h-16 md:w-20 md:h-20'}`}>
                  <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt={user.name} />
                  <div className={`absolute -bottom-2 md:-bottom-3 left-1/2 -translate-x-1/2 rounded-full w-6 h-6 md:w-8 md:h-8 flex items-center justify-center font-bold text-xs md:text-sm border-2 border-white shadow-sm ${badgeColor}`}>
                    {rank}
                  </div>
                </div>
                <div className="text-center mt-3 md:mt-4">
                  <h3 className={`font-extrabold text-gray-900 truncate w-24 md:w-32 ${isFirst ? 'text-base md:text-lg' : 'text-sm md:text-base'}`}>{user.name}</h3>
                  <p className="text-xs md:text-sm text-purple-500 font-medium truncate w-24 md:w-32">{user.username}</p>
                </div>
              </div>

              {/* Podium Block */}
              <div className={`w-full rounded-t-xl shadow-inner flex flex-col items-center justify-start pt-4 transition-all duration-300 group-hover:brightness-105 ${podiumColor} ${height}`}>
                <span className={`font-black text-gray-800 ${isFirst ? 'text-lg md:text-xl' : 'text-sm md:text-lg'}`}>
                  {formatScore(user.score)}
                </span>
                <span className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">Pts</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* List Section */}
      <div className="w-full bg-white rounded-[2rem] p-4 md:p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col">
          <div className="flex items-center text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-4">
            <div className="w-12 text-center">Rank</div>
            <div className="flex-1 ml-4">Creator</div>
            <div className="w-24 text-right hidden md:block">Trend</div>
            <div className="w-24 text-right">Score</div>
          </div>
          
          <div className="flex flex-col gap-2">
            {restOfList.map((user, index) => (
              <div 
                key={user.id}
                className="flex items-center px-4 py-3 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
              >
                <div className="w-12 flex justify-center">
                  <span className="text-lg font-bold text-gray-400 group-hover:text-gray-900 transition-colors">{index + 4}</span>
                </div>
                
                <div className="flex-1 flex items-center gap-4 ml-4">
                  <img src={user.avatar} className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border border-gray-200" alt={user.name} />
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm md:text-base text-gray-900">{user.name}</span>
                    <span className="text-xs md:text-sm text-gray-500">{user.username}</span>
                  </div>
                </div>

                <div className="w-24 hidden md:flex justify-end">
                  {user.trend === 'up' && <div className="flex items-center text-emerald-500 bg-emerald-50 px-2.5 py-1 rounded-full text-xs font-bold"><TrendingUp size={14} className="mr-1" /> Up</div>}
                  {user.trend === 'down' && <div className="flex items-center text-rose-500 bg-rose-50 px-2.5 py-1 rounded-full text-xs font-bold"><TrendingDown size={14} className="mr-1" /> Down</div>}
                  {user.trend === 'same' && <div className="flex items-center text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full text-xs font-bold"><Minus size={14} className="mr-1" /> Same</div>}
                </div>

                <div className="w-24 flex justify-end items-center">
                  <span className="font-bold text-gray-900">{formatScore(user.score)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
