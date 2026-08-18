import { Grid, Square, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const GALLERY_IMAGES = [
  'https://picsum.photos/seed/gal1/600/600',
  'https://picsum.photos/seed/gal2/600/600',
  'https://picsum.photos/seed/gal3/600/600',
  'https://picsum.photos/seed/gal4/600/600',
  'https://picsum.photos/seed/gal5/600/600',
  'https://picsum.photos/seed/gal6/600/600',
  'https://picsum.photos/seed/gal7/600/600',
  'https://picsum.photos/seed/gal8/600/600',
  'https://picsum.photos/seed/gal9/600/600',
];

export default function Gallery() {
  const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { username } = useParams();
  
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    username: username || 'wanderlust.lisa',
    bio: 'Exploring the intersection of light and digital spaces.'
  });

  // Handle escape key for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight' && lightboxIndex !== null) setLightboxIndex((prev) => prev !== null ? (prev + 1) % GALLERY_IMAGES.length : null);
      if (e.key === 'ArrowLeft' && lightboxIndex !== null) setLightboxIndex((prev) => prev !== null ? (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <div className="w-full min-h-full pb-24 lg:pb-12 pt-8 px-4 lg:px-0">
      
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="w-24 h-24 rounded-full bg-white border border-gray-200 mb-6 overflow-hidden p-1 shadow-sm">
          <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${profileData.username}`} className="w-full h-full rounded-full object-cover" />
        </div>
        <h1 className="font-display text-3xl font-bold mb-2 text-[#1f2937]">{profileData.username}</h1>
        <p className="text-[#6b7280] max-w-sm mb-8 text-sm">
          {profileData.bio}
        </p>
        <button 
          onClick={() => setIsEditingProfile(true)}
          className="border border-gray-200 bg-white rounded-full px-6 py-2 font-medium hover:bg-gray-50 active:scale-95 transition-all text-sm shadow-sm text-[#1f2937]"
        >
          Edit Profile
        </button>
      </div>

      {/* Grid Controls */}
      <div className="flex justify-center gap-12 border-b border-gray-200 pb-4 mb-8">
        <button 
          onClick={() => setViewMode('feed')}
          className={`pb-4 -mb-[18px] transition-colors ${viewMode === 'feed' ? 'text-[#9b72fa] border-b-2 border-[#9b72fa]' : 'text-[#9ca3af] hover:text-[#9b72fa]'}`}
        >
          <Square size={20} />
        </button>
        <button 
          onClick={() => setViewMode('grid')}
          className={`pb-4 -mb-[18px] transition-colors ${viewMode === 'grid' ? 'text-[#9b72fa] border-b-2 border-[#9b72fa]' : 'text-[#9ca3af] hover:text-[#9b72fa]'}`}
        >
          <Grid size={20} />
        </button>
      </div>

      {/* The Gallery Grid */}
      <div className={viewMode === 'grid' ? "grid grid-cols-3 gap-1 lg:gap-2" : "flex flex-col gap-4 max-w-[600px] mx-auto"}>
        {GALLERY_IMAGES.map((imgUrl, i) => (
          <div 
            key={i} 
            onClick={() => setLightboxIndex(i)}
            className={viewMode === 'grid' ? "aspect-square bg-white border border-gray-100 lg:rounded-xl relative group cursor-pointer overflow-hidden shadow-sm" : "w-full aspect-[4/5] bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm cursor-pointer relative group"}
          >
             {viewMode === 'grid' && <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors z-10" />}
             <img src={imgUrl} className={`w-full h-full object-cover transition-transform duration-500 ${viewMode === 'grid' ? 'group-hover:scale-105' : 'group-hover:scale-[1.02]'}`} alt={`Gallery item ${i}`} />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center animate-in fade-in duration-200" onClick={() => setLightboxIndex(null)}>
          
          {/* Close Button */}
          <button className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-2 backdrop-blur-sm z-50" onClick={() => setLightboxIndex(null)}>
            <X size={28} />
          </button>
          
          {/* Image Counter */}
          <div className="absolute top-8 left-8 text-white/70 font-medium text-sm tracking-widest z-50">
             {lightboxIndex + 1} / {GALLERY_IMAGES.length}
          </div>

          {/* Prev Button */}
          <button className="absolute left-4 lg:left-12 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-3 backdrop-blur-sm z-50 active:scale-95" onClick={prevImage}>
            <ChevronLeft size={32} />
          </button>

          {/* Main Image */}
          <div className="relative w-full h-full p-4 md:p-12 flex items-center justify-center">
            <img 
              src={GALLERY_IMAGES[lightboxIndex]} 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-200" 
              alt="Lightbox view" 
              onClick={(e) => e.stopPropagation()} // Prevent click from closing
            />
          </div>

          {/* Next Button */}
          <button className="absolute right-4 lg:right-12 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-3 backdrop-blur-sm z-50 active:scale-95" onClick={nextImage}>
            <ChevronRight size={32} />
          </button>
          
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-[110] bg-black/50 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-[#1f2937]">Edit Profile</h2>
               <button onClick={() => setIsEditingProfile(false)} className="p-2 bg-gray-100 rounded-full text-gray-500 hover:text-gray-800 transition-colors">
                 <X size={18} />
               </button>
            </div>
            
            <div className="flex flex-col gap-5">
              <div>
                <label className="text-sm font-bold text-[#1f2937] block mb-2">Username</label>
                <input 
                  type="text" 
                  value={profileData.username}
                  onChange={(e) => setProfileData({...profileData, username: e.target.value})}
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#9b72fa]/20 focus:border-[#9b72fa] transition-all"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-[#1f2937] block mb-2">Bio</label>
                <textarea 
                  value={profileData.bio}
                  onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#9b72fa]/20 focus:border-[#9b72fa] h-28 resize-none transition-all"
                />
              </div>
              
              <div className="flex justify-end gap-3 mt-4">
                <button 
                  onClick={() => setIsEditingProfile(false)}
                  className="px-6 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-full transition-colors active:scale-95"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsEditingProfile(false)}
                  className="px-6 py-2.5 text-sm font-bold text-white bg-[#9b72fa] hover:bg-[#8b5cf6] rounded-full transition-colors shadow-sm active:scale-95"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
