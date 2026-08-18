import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuthStore();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'test' && password === 'test@123') {
      login('test');
      navigate('/');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row font-sans bg-[#0a0a0a] text-textPrimary">
      
      {/* LEFT COLUMN: Brand & Marketing */}
      <div className="hidden md:flex flex-1 flex-col items-center justify-center p-12 bg-[#000000] border-r border-border/30 relative overflow-hidden">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-lg w-full relative z-10 flex flex-col items-center text-center">
          
          <h2 className="text-4xl lg:text-5xl font-semibold leading-tight mb-16 font-sans tracking-tight">
            See everyday moments from your <span className="text-[#f94d76]">close friends</span>.
          </h2>

          <div className="relative w-full aspect-[4/5] max-w-[320px]">
             <div className="absolute inset-0 bg-[#121212] border-[6px] border-[#262626] rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] z-20 translate-y-4">
                <img src="https://picsum.photos/seed/login1/600/800" className="w-full h-full object-cover" alt="App screenshot" />
             </div>
             <div className="absolute top-20 -left-16 w-32 h-48 bg-surface rounded-2xl overflow-hidden shadow-2xl z-10 -rotate-6 border border-border/50">
                <img src="https://picsum.photos/seed/login2/300/450" className="w-full h-full object-cover" alt="User" />
             </div>
             <div className="absolute bottom-24 -right-14 w-28 h-28 bg-surface rounded-full overflow-hidden shadow-2xl z-30 rotate-12 border-4 border-black">
                <img src="https://i.pravatar.cc/150?img=5" className="w-full h-full object-cover" alt="User" />
             </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Authentication */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 bg-[#0a0a0a]">
        
        <div className="w-full max-w-[350px] bg-[#000000] md:border border-[#262626] p-10 flex flex-col items-center">
          
          <div className="w-full text-left mb-10">
            <img src="/aether-white.png" alt="Aether Logo" className="h-12 object-contain" />
          </div>
          
          <div className="w-full text-left mb-8 flex flex-col gap-1.5">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Log into Aether</h2>
            <p className="text-sm text-[#a8a8a8] mt-1">(Use <strong className="text-white">test</strong> / <strong className="text-white">test@123</strong> to login)</p>
          </div>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-3">
            {error && <div className="w-full p-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center rounded">{error}</div>}
            
            <div className="w-full relative">
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Mobile number, username or email"
                className="w-full bg-[#121212] border border-[#363636] rounded-[3px] px-2 pt-2.5 pb-2 text-xs text-white placeholder:text-[#a8a8a8] focus:outline-none focus:border-[#a8a8a8] transition-colors"
                required
              />
            </div>
            
            <div className="w-full relative">
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password"
                className="w-full bg-[#121212] border border-[#363636] rounded-[3px] px-2 pt-2.5 pb-2 text-xs text-white placeholder:text-[#a8a8a8] focus:outline-none focus:border-[#a8a8a8] transition-colors"
                required
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#9b72fa] hover:bg-[#8b5cf6] text-white font-bold py-2.5 rounded-full mt-3 transition-colors text-sm shadow-sm active:scale-[0.98]"
            >
              Log in
            </button>
            
            <div className="w-full flex justify-center mt-3">
              <a href="#" className="text-[13px] text-white hover:text-[#a8a8a8] transition-colors">Forgot password?</a>
            </div>

          </form>

          <button 
            type="button" 
            className="w-full flex items-center justify-center gap-2 mt-6 bg-[#1a1a1a] hover:bg-[#262626] border border-[#363636] text-white font-semibold py-2 rounded-lg transition-colors text-sm"
          >
            <svg className="w-5 h-5 text-[#1877f2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            Log in with Facebook
          </button>

          <button 
            type="button" 
            className="w-full flex items-center justify-center gap-2 mt-4 text-[#0095f6] hover:text-white font-semibold py-2 transition-colors text-[13px]"
          >
            Create new account
          </button>
        </div>
        
        <div className="mt-6 text-center text-sm w-full max-w-[350px]">
          <p className="text-white mb-4">Get the app.</p>
          <div className="flex justify-center gap-2">
            <div className="w-[136px] h-10 bg-black border border-[#363636] rounded-md flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-white/5 transition">
              App Store
            </div>
            <div className="w-[136px] h-10 bg-black border border-[#363636] rounded-md flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-white/5 transition">
              Google Play
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
