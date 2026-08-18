import { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { usePostStore } from '../store/postStore';
import { useAuthStore } from '../store/authStore';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreatePostModal({ isOpen, onClose }: Props) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  
  const { addPost } = usePostStore();
  const { user } = useAuthStore();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const finalImage = imageUrl.trim() !== '' ? imageUrl : `https://picsum.photos/seed/${Date.now()}/800/1000`;
    
    addPost({
      author: user.username,
      avatar: user.avatar,
      image: finalImage,
      caption: caption,
      location: location || 'Aether Network'
    });
    
    setImageUrl('');
    setCaption('');
    setLocation('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white rounded-[1.5rem] shadow-xl overflow-hidden flex flex-col border border-gray-100">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-bold text-[#1f2937]">Create new post</h2>
          <button onClick={onClose} className="text-[#9ca3af] hover:text-[#4b5563] transition bg-gray-50 p-1.5 rounded-full">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          <div className="flex items-center gap-3 mb-2">
            <img src={user?.avatar} alt="You" className="w-10 h-10 rounded-full border border-gray-100" />
            <span className="font-bold text-sm text-[#1f2937]">{user?.username}</span>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[#6b7280] uppercase">Image URL (Optional)</label>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:border-[#9b72fa] transition-colors">
              <ImageIcon size={18} className="text-[#9ca3af]" />
              <input 
                type="text" 
                placeholder="Leave blank for random image..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-transparent text-sm text-[#1f2937] placeholder:text-gray-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[#6b7280] uppercase">Caption</label>
            <textarea 
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full h-24 bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-[#1f2937] placeholder:text-gray-400 focus:outline-none focus:border-[#9b72fa] resize-none transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[#6b7280] uppercase">Location</label>
            <input 
              type="text" 
              placeholder="Add location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#1f2937] placeholder:text-gray-400 focus:outline-none focus:border-[#9b72fa] transition-colors"
            />
          </div>

          <button type="submit" className="w-full bg-[#9b72fa] hover:bg-[#8b5cf6] text-white font-bold py-3.5 rounded-xl mt-4 transition-colors shadow-md">
            Share Post
          </button>
        </form>
      </div>
    </div>
  );
}
