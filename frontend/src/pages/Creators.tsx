import { useState } from 'react';
import { Search, Star, TrendingUp, Users as UsersIcon, CheckCircle2 } from 'lucide-react';

const CREATORS = [
  {
    id: 1,
    name: "Elena Rodriguez",
    username: "@elena_creates",
    avatar: "https://i.pravatar.cc/150?img=47",
    cover: "https://picsum.photos/seed/c1/800/400",
    category: "Digital Art",
    followers: "124K",
    isFollowing: false,
    verified: true,
    bio: "Exploring the intersection of technology and emotion through digital canvas."
  },
  {
    id: 2,
    name: "Marcus Chen",
    username: "@marcus_vfx",
    avatar: "https://i.pravatar.cc/150?img=11",
    cover: "https://picsum.photos/seed/c2/800/400",
    category: "3D Animation",
    followers: "89K",
    isFollowing: true,
    verified: true,
    bio: "Bringing imagination to life, one frame at a time. Cinema4D & Blender."
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    username: "@sarahj_photo",
    avatar: "https://i.pravatar.cc/150?img=5",
    cover: "https://picsum.photos/seed/c3/800/400",
    category: "Photography",
    followers: "210K",
    isFollowing: false,
    verified: true,
    bio: "Chasing light around the globe. Sony Alpha ambassador."
  },
  {
    id: 4,
    name: "David Kim",
    username: "@dk_beats",
    avatar: "https://i.pravatar.cc/150?img=33",
    cover: "https://picsum.photos/seed/c4/800/400",
    category: "Music Production",
    followers: "45K",
    isFollowing: false,
    verified: false,
    bio: "Lo-fi beats to relax/study to. Weekly beat breakdowns."
  },
  {
    id: 5,
    name: "Aisha Patel",
    username: "@aisha_codes",
    avatar: "https://i.pravatar.cc/150?img=20",
    cover: "https://picsum.photos/seed/c5/800/400",
    category: "Tech & Education",
    followers: "312K",
    isFollowing: false,
    verified: true,
    bio: "Demystifying AI and Web3. Making tech accessible for everyone."
  },
  {
    id: 6,
    name: "Lucas Silva",
    username: "@lucas_fit",
    avatar: "https://i.pravatar.cc/150?img=60",
    cover: "https://picsum.photos/seed/c6/800/400",
    category: "Fitness & Health",
    followers: "1.2M",
    isFollowing: false,
    verified: true,
    bio: "Evidence-based training and nutrition. Transform your life today."
  }
];

const CATEGORIES = ["All", "Trending", "Photography", "Digital Art", "Music", "Tech"];

export default function Creators() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [creators, setCreators] = useState(CREATORS);

  const toggleFollow = (id: number) => {
    setCreators(creators.map(c => 
      c.id === id ? { ...c, isFollowing: !c.isFollowing } : c
    ));
  };

  const filteredCreators = creators.filter(c => 
    (activeCategory === "All" || c.category.includes(activeCategory) || (activeCategory === "Trending" && parseInt(c.followers) > 100)) &&
    (c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.username.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="w-full flex flex-col gap-8 pb-10 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="w-full bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-50 rounded-full blur-[60px] translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
              Discover Creators
            </h1>
            <p className="text-gray-500 font-medium">Find and connect with inspiring people</p>
          </div>
          
          <div className="w-full md:w-auto relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-500 transition-colors">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Search creators..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-72 bg-gray-50/50 border border-gray-200 text-gray-900 text-sm rounded-full focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 block pl-11 p-3 transition-all outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Categories / Tags */}
        <div className="relative z-10 mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 active:scale-95 ${
                activeCategory === category 
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {category === "Trending" && <TrendingUp size={14} className="inline mr-1.5 -mt-0.5 text-purple-400" />}
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCreators.map(creator => (
          <div 
            key={creator.id}
            className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Cover Image */}
            <div className="h-32 w-full relative overflow-hidden">
              <img 
                src={creator.cover} 
                alt="Cover" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            {/* Avatar & Main Info */}
            <div className="px-6 pb-6 relative">
              <div className="flex justify-between items-end -mt-10 mb-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white">
                    <img src={creator.avatar} alt={creator.name} className="w-full h-full object-cover" />
                  </div>
                  {creator.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 fill-blue-50" />
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={() => toggleFollow(creator.id)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 active:scale-95 shadow-sm
                    ${creator.isFollowing 
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                      : 'bg-[#9b72fa] text-white hover:bg-[#8b5cf6] hover:shadow-purple-500/25 hover:shadow-lg'
                    }`}
                >
                  {creator.isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>

              <div>
                <h3 className="font-extrabold text-lg text-gray-900 leading-tight">
                  {creator.name}
                </h3>
                <p className="text-purple-500 font-medium text-sm mb-3">
                  {creator.username}
                </p>
                
                <p className="text-gray-600 text-sm line-clamp-2 mb-5 h-10 leading-relaxed">
                  {creator.bio}
                </p>

                <div className="flex items-center justify-between gap-2 text-sm pt-4 border-t border-gray-100 flex-wrap">
                  <div className="flex items-center gap-1.5 text-gray-500 font-medium whitespace-nowrap">
                    <UsersIcon size={16} className="text-gray-400 flex-shrink-0" />
                    <span className="text-gray-900 font-bold">{creator.followers}</span> followers
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 font-medium min-w-0">
                    <Star size={16} className="text-yellow-400 fill-yellow-400/20 flex-shrink-0" />
                    <span className="truncate">{creator.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCreators.length === 0 && (
        <div className="w-full py-20 flex flex-col items-center justify-center text-gray-500">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <Search size={24} className="text-gray-400" />
          </div>
          <p className="font-medium text-lg">No creators found</p>
          <p className="text-sm">Try adjusting your search or category filter.</p>
        </div>
      )}

    </div>
  );
}
