import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, MessageSquare, Bell, User, Compass, Users, CircleDollarSign, MoreHorizontal, Trophy } from 'lucide-react';
import { useState } from 'react';
import CreatePostModal from '../components/CreatePostModal';
import { useAuthStore } from '../store/authStore';

export default function MainLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const { user, logout } = useAuthStore();

  const [suggestedCreators, setSuggestedCreators] = useState([
    { name: 'Isabella Vance', sub: 'Popular Creator', img: 'https://i.pravatar.cc/150?img=4', isFollowing: false },
    { name: 'Marcus Thorne', sub: 'Followed by Demo', img: 'https://i.pravatar.cc/150?img=8', isFollowing: false },
    { name: 'Chloe Beck', sub: 'Suggested For You', img: 'https://i.pravatar.cc/150?img=1', isFollowing: false },
    { name: 'Julian Foster', sub: 'Suggested For You', img: 'https://i.pravatar.cc/150?img=12', isFollowing: false },
  ]);

  const toggleFollow = (index: number) => {
    const newCreators = [...suggestedCreators];
    newCreators[index].isFollowing = !newCreators[index].isFollowing;
    setSuggestedCreators(newCreators);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { icon: <Home size={20} />, label: 'Home', path: '/' },
    { icon: <MessageSquare size={20} />, label: 'Post with Comments', path: '/post-comments' },
    { icon: <Users size={20} />, label: 'Creators', path: '/creators' },
    { icon: <User size={20} />, label: 'Profile', path: '/gallery' },
    { icon: <MessageSquare size={20} />, label: 'Messages', path: '/messages' },
    { icon: <Bell size={20} />, label: 'Notifications', badge: 3, path: '/notifications' },
    { icon: <Trophy size={20} />, label: 'Leaderboard', path: '/leaderboard' },
    { icon: <Users size={20} />, label: 'Users', path: '/users' },
  ];

  const activeNavItem = navItems.find(item => item.path === pathname) || navItems[0];

  return (
    <div className="relative flex h-screen w-full font-sans bg-[#f0f2f5] text-[#1f2937] overflow-hidden">
      
      <div className="w-full max-w-screen-2xl mx-auto h-full flex">
        
        {/* Left Sidebar */}
        <aside className="w-[280px] h-full flex flex-col py-6 px-6 shrink-0 overflow-y-auto scrollbar-hide border-r border-gray-200/50">
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/')}>
             <img src="/aether-black.png" alt="Aether Logo" className="h-8 object-contain -ml-2" />
          </div>

          <nav className="flex flex-col gap-1 mb-8">
            {navItems.map((item, idx) => {
              const isActive = item.path === pathname;
              return (
              <button 
                key={idx}
                onClick={() => item.path && navigate(item.path)}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl transition-colors font-medium text-[14px]
                  ${isActive ? 'bg-white text-[#9b72fa] shadow-sm' : 'text-[#6b7280] hover:bg-white/50 hover:text-[#1f2937]'}
                `}
              >
                <div className="flex items-center gap-4">
                  {item.icon} {item.label}
                </div>
                {item.badge && (
                  <span className="bg-[#ec4899] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            )})}
          </nav>

          <button onClick={() => setIsCreateOpen(true)} className="w-full bg-[#9b72fa] hover:bg-[#8b5cf6] text-white font-bold py-3.5 rounded-2xl shadow-sm transition-colors mb-auto flex items-center justify-center gap-2 text-sm">
            <CircleDollarSign size={18} /> Become a Creator
          </button>

          <div className="mt-8 flex items-center justify-between relative">
            <div className="flex items-center gap-3">
              <img src={user?.avatar} className="w-10 h-10 rounded-full object-cover shadow-sm" alt="Profile" />
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm text-[#1f2937] leading-tight">{user?.fullName}</span>
                <span className="text-xs text-[#9ca3af]">@{user?.username}</span>
              </div>
            </div>
            <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className="text-[#9ca3af] hover:text-[#1f2937] transition-colors p-2 -mr-2">
              <MoreHorizontal size={20} />
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
                <div className="absolute bottom-12 right-0 bg-white border border-gray-100 shadow-lg rounded-xl overflow-hidden py-1 w-40 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <button 
                    onClick={() => { setIsProfileMenuOpen(false); navigate('/gallery'); }} 
                    className="w-full text-left px-4 py-2 text-sm text-[#1f2937] hover:bg-gray-50 transition-colors"
                  >
                    Edit Profile
                  </button>
                  <button 
                    onClick={handleLogout} 
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors font-medium"
                  >
                    Log Out
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>

        {/* Center Column */}
        <main className="flex-1 h-full overflow-y-auto scrollbar-hide flex flex-col px-4 lg:px-8 xl:px-12 relative">
          {/* Header */}
          <div className="sticky top-0 z-20 bg-[#f0f2f5]/90 backdrop-blur-md py-6 flex items-center gap-2 text-[#9ca3af] font-semibold text-sm border-b border-transparent">
             <div className="text-[#1f2937] [&>svg]:w-[18px] [&>svg]:h-[18px]">{activeNavItem.icon}</div>
             <span className="text-[#1f2937]">{activeNavItem.label}</span>
          </div>

          <div className="pb-12 pt-4 w-full max-w-[850px] mx-auto">
            <Outlet />
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-[340px] xl:w-[380px] h-full flex flex-col py-6 px-6 shrink-0 overflow-y-auto scrollbar-hide gap-6 border-l border-gray-200/50">
          
          <div className="relative w-full">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
            <input 
              type="text" 
              placeholder="Search Creators..." 
              className="w-full bg-white rounded-[14px] py-3 pl-11 pr-4 text-sm font-medium text-[#1f2937] placeholder:text-[#9ca3af] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#9b72fa]/20 border border-gray-100"
            />
          </div>

          {/* Online Creators Widget */}
          <div className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-[#1f2937] mb-5 text-sm">Online Creators</h3>
            <div className="flex flex-wrap gap-3">
              {[1,2,3,4,5,6,7,8].map((i) => (
                <div key={i} className="relative">
                  <img src={`https://i.pravatar.cc/150?img=${i+20}`} className="w-10 h-10 rounded-full object-cover shadow-sm border border-gray-100" />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Creators Widget */}
          <div className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-5">
               <h3 className="font-bold text-[#1f2937] text-sm">Suggested Creators</h3>
               <button className="text-[11px] font-bold text-[#9b72fa] hover:underline">See All</button>
            </div>
            <div className="flex flex-col gap-5">
              {suggestedCreators.map((creator, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={creator.img} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                    <div className="flex flex-col">
                      <span className="font-bold text-[13px] text-[#1f2937] hover:underline cursor-pointer leading-tight">{creator.name}</span>
                      <span className="text-[11px] text-[#9ca3af]">{creator.sub}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => toggleFollow(i)}
                    className={`text-[11px] font-bold py-1.5 px-4 rounded-full transition-colors ${creator.isFollowing ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-[#9b72fa] hover:bg-[#8b5cf6] text-white'}`}
                  >
                    {creator.isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Top Creators Widget */}
          <div className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-[#1f2937] mb-6 text-sm">Top Creators</h3>
            
            <div className="flex justify-between text-[10px] font-bold text-[#9ca3af] mb-4 px-2 uppercase tracking-wider">
              <span>#</span>
              <span className="flex-1 ml-4">USER</span>
              <span>REVENUE</span>
            </div>

            <div className="flex flex-col gap-5">
              {[
                { rank: 1, name: 'Lucas Montgomery', rev: '$22,000', img: 'https://i.pravatar.cc/150?img=11' },
                { rank: 2, name: 'Mia Gallagher', rev: '$12,500', img: 'https://i.pravatar.cc/150?img=5' },
                { rank: 3, name: 'Noah Davenport', rev: '$8,000', img: 'https://i.pravatar.cc/150?img=3' },
                { rank: 4, name: 'Isabella Vance', rev: '$7,000', img: 'https://i.pravatar.cc/150?img=4' },
                { rank: 5, name: 'Marcus Thorne', rev: '$6,500', img: 'https://i.pravatar.cc/150?img=8' },
                { rank: 6, name: 'Chloe Beck', rev: '$5,500', img: 'https://i.pravatar.cc/150?img=1' },
              ].map((creator) => (
                <div key={creator.rank} className="flex items-center justify-between px-2">
                  <div className="w-4 text-[11px] font-bold text-[#9ca3af]">
                    {creator.rank <= 3 ? <Trophy size={14} className={creator.rank === 1 ? 'text-red-500' : creator.rank === 2 ? 'text-orange-400' : 'text-blue-400'} /> : `#${creator.rank}`}
                  </div>
                  <div className="flex-1 ml-4 flex items-center gap-3">
                    <img src={creator.img} className="w-7 h-7 rounded-full object-cover" />
                    <span className="text-xs font-medium text-[#4b5563]">{creator.name}</span>
                  </div>
                  <span className="text-xs font-bold text-[#4b5563]">{creator.rev}</span>
                </div>
              ))}
            </div>
          </div>

        </aside>

      </div>
      
      {/* Floating Theme Toggle (Match screenshot bottom right) */}
      <div className="fixed right-6 bottom-6 bg-white rounded-full p-1.5 flex items-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] gap-1 border border-gray-100 z-50">
         <div className="bg-[#f0eaff] text-[#9b72fa] p-2 rounded-full cursor-pointer"><Home size={16} /></div>
         <div className="text-gray-400 p-2 rounded-full cursor-pointer hover:text-gray-600"><Compass size={16} /></div>
      </div>

      <CreatePostModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </div>
  );
}
