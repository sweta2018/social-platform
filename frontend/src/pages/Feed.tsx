import { Heart, MessageSquare, MoreHorizontal, CircleDollarSign, Image as ImageIcon, Smile, AlignLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePostStore } from '../store/postStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const MULTI_IMAGES = [
  "https://picsum.photos/seed/multi1/600/800",
  "https://picsum.photos/seed/multi2/600/400",
  "https://picsum.photos/seed/multi3/600/400",
  "https://picsum.photos/seed/multi4/600/400",
  "https://picsum.photos/seed/multi5/600/400",
  "https://picsum.photos/seed/multi6/600/400",
  "https://picsum.photos/seed/multi7/600/400",
];

export default function Feed() {
  const { posts, toggleLike, loadMorePosts, addPost } = usePostStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [activeImages, setActiveImages] = useState<string[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [caption, setCaption] = useState('');

  const handlePost = () => {
    if (!caption.trim() || !user) return;
    
    addPost({
      author: user.username,
      avatar: user.avatar,
      caption: caption.trim(),
      location: 'Earth',
      image: `https://picsum.photos/seed/${Date.now()}/800/800`
    });
    
    setCaption('');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setActiveImages(null);
      }
      if (e.key === 'ArrowRight' && lightboxIndex !== null && activeImages) {
        setLightboxIndex((prev) => prev !== null ? (prev + 1) % activeImages.length : null);
      }
      if (e.key === 'ArrowLeft' && lightboxIndex !== null && activeImages) {
        setLightboxIndex((prev) => prev !== null ? (prev - 1 + activeImages.length) % activeImages.length : null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, activeImages]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && activeImages) setLightboxIndex((lightboxIndex + 1) % activeImages.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && activeImages) setLightboxIndex((lightboxIndex - 1 + activeImages.length) % activeImages.length);
  };

  const openLightbox = (images: string[], index: number) => {
    setActiveImages(images);
    setLightboxIndex(index);
  };

  return (
    <div className="w-full flex flex-col gap-6">
      
      {/* Inline Create Post (X.com Style) */}
      <div className="w-full bg-white rounded-[1.5rem] pt-5 shadow-sm border border-gray-100 flex flex-col">
        <div className="flex gap-3 px-5">
          <img src={user?.avatar || "https://i.pravatar.cc/150?img=1"} className="w-10 h-10 rounded-full object-cover" />
          <div className="flex-1 flex flex-col pt-1">
            <input 
               type="text" 
               placeholder="What's happening?" 
               className="w-full bg-transparent text-xl text-[#1f2937] placeholder:text-gray-500 focus:outline-none mb-6"
               value={caption}
               onChange={(e) => setCaption(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handlePost()}
            />
            
            <div className="w-full border-b border-gray-100 mb-3"></div>
            
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1 text-[#9b72fa]">
                 <button className="p-2 hover:bg-purple-50 rounded-full transition-colors"><ImageIcon size={20} /></button>
                 <button className="p-2 hover:bg-purple-50 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M7 15h2v-6H7v6zM11 15h2v-6h-2v6zM15 15h2v-6h-2v6z"></path></svg>
                 </button>
                 <button className="p-2 hover:bg-purple-50 rounded-full transition-colors"><AlignLeft size={20} /></button>
                 <button className="p-2 hover:bg-purple-50 rounded-full transition-colors"><Smile size={20} /></button>
                 <button className="p-2 hover:bg-purple-50 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                 </button>
              </div>
              
              <button 
                onClick={handlePost}
                disabled={!caption.trim()}
                className="bg-[#9b72fa] hover:bg-[#8b5cf6] text-white font-bold py-1.5 px-6 rounded-full text-[15px] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </div>
        </div>
        
        {/* Show Posts Divider */}
        <div className="w-full border-t border-gray-100 py-3 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors rounded-b-[1.5rem]">
           <span className="text-[#9b72fa] font-medium text-[15px]">Show 35 posts</span>
        </div>
      </div>

      {/* Posts */}
      {posts.map((post, index) => (
        <div key={post.id} className="w-full bg-white rounded-[1.5rem] p-5 shadow-sm border border-gray-100 flex flex-col">
          
          {/* Post Header */}
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full overflow-hidden cursor-pointer border border-gray-100 hover:opacity-80 transition-opacity"
                onClick={() => navigate(`/profile/${post.author}`)}
              >
                 <img src={post.avatar} alt={post.author} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span 
                  onClick={() => navigate(`/profile/${post.author}`)}
                  className="font-bold text-sm text-[#9b72fa] hover:underline cursor-pointer"
                >
                  {post.author}
                </span>
                <span className="text-[#9ca3af] text-[11px] font-medium">{Math.floor(Math.random() * 24) + 1} hour ago</span>
              </div>
            </div>
            <button className="bg-[#f3f4f6] text-[#9ca3af] hover:text-[#4b5563] p-1.5 rounded-full transition-colors active:scale-95">
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* Post Image Grid */}
          <div className="w-full relative rounded-[1.25rem] overflow-hidden bg-gray-100 cursor-pointer shadow-inner">
            {index === 0 ? (
              // Multi-image grid layout for the first post (matches screenshot)
              <div className="grid grid-cols-2 gap-1 h-[400px]">
                 <div className="w-full h-full" onClick={() => openLightbox(MULTI_IMAGES, 0)}>
                    <img src={MULTI_IMAGES[0]} className="w-full h-full object-cover hover:opacity-95 transition-opacity" />
                 </div>
                 <div className="grid grid-rows-2 gap-1 h-full">
                    <div className="w-full h-full" onClick={() => openLightbox(MULTI_IMAGES, 1)}>
                       <img src={MULTI_IMAGES[1]} className="w-full h-full object-cover hover:opacity-95 transition-opacity" />
                    </div>
                    <div className="w-full h-full relative group" onClick={() => openLightbox(MULTI_IMAGES, 2)}>
                       <img src={MULTI_IMAGES[2]} className="w-full h-full object-cover group-hover:opacity-95 transition-opacity" />
                       <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-white text-2xl font-bold">+{MULTI_IMAGES.length - 3}</span>
                       </div>
                    </div>
                 </div>
              </div>
            ) : (
              // Standard single image post
              <img 
                src={post.image} 
                alt="Post content"
                className="w-full h-auto max-h-[500px] object-cover"
                onClick={() => openLightbox([post.image], 0)}
              />
            )}
          </div>

          {/* Post Caption (if any) */}
          {post.caption && (
             <div className="px-2 mt-4 text-sm text-[#4b5563]">
                {post.caption} <span className="text-[#9ca3af] cursor-pointer hover:underline">...read more</span>
             </div>
          )}

          {/* Separator Line */}
          <div className="w-full border-b border-dashed border-gray-200 my-4"></div>
          
          {/* Post Actions */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors active:scale-95
                  ${post.isLiked ? 'bg-pink-50 text-pink-500' : 'bg-pink-50/50 text-pink-400 hover:bg-pink-50'}
                `}
              >
                <Heart size={16} className={post.isLiked ? 'fill-pink-500' : ''} />
                {post.likes > 1000 ? (post.likes / 1000).toFixed(1) + 'k' : post.likes}
              </button>
              
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#f3f0ff] text-[#9b72fa] hover:bg-[#ece5ff] transition-colors active:scale-95">
                <MessageSquare size={16} />
                {post.comments > 1000 ? (post.comments / 1000).toFixed(1) + 'k' : post.comments}
              </button>
              
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-cyan-50 text-cyan-500 hover:bg-cyan-100 transition-colors active:scale-95">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                {Math.floor(Math.random() * 5) + 1}.{Math.floor(Math.random() * 9)}k
              </button>
            </div>
            
            <button className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-rose-50 text-rose-500 hover:bg-rose-100 transition-colors active:scale-95 border border-rose-100/50 shadow-sm">
              <CircleDollarSign size={16} /> Tip
            </button>
          </div>

        </div>
      ))}

      {/* Load More Button */}
      <div className="w-full flex justify-center py-4 mb-4">
        <button 
          onClick={loadMorePosts} 
          className="bg-white hover:bg-gray-50 text-[#9b72fa] font-bold py-3 px-8 rounded-full shadow-sm border border-gray-100 transition-colors active:scale-95"
        >
          Load More Posts
        </button>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && activeImages && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center animate-in fade-in duration-200" onClick={() => { setLightboxIndex(null); setActiveImages(null); }}>
          
          <button className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-2 backdrop-blur-sm z-50" onClick={() => { setLightboxIndex(null); setActiveImages(null); }}>
            <X size={28} />
          </button>
          
          {activeImages.length > 1 && (
            <div className="absolute top-8 left-8 text-white/70 font-medium text-sm tracking-widest z-50">
               {lightboxIndex + 1} / {activeImages.length}
            </div>
          )}

          {activeImages.length > 1 && (
            <button className="absolute left-4 lg:left-12 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-3 backdrop-blur-sm z-50 active:scale-95" onClick={prevImage}>
              <ChevronLeft size={32} />
            </button>
          )}

          <div className="relative w-full h-full p-4 md:p-12 flex items-center justify-center">
            <img 
              src={activeImages[lightboxIndex]} 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-200" 
              alt="Lightbox view" 
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {activeImages.length > 1 && (
            <button className="absolute right-4 lg:right-12 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-3 backdrop-blur-sm z-50 active:scale-95" onClick={nextImage}>
              <ChevronRight size={32} />
            </button>
          )}
          
        </div>
      )}

    </div>
  );
}
