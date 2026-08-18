import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Feed from './pages/Feed';
import Gallery from './pages/Gallery';
import Login from './pages/Login';
import { useAuthStore } from './store/authStore';
import PostComments from './pages/PostComments';
import Creators from './pages/Creators';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import Leaderboard from './pages/Leaderboard';
import Users from './pages/Users';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route index element={<Feed />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="profile/:username" element={<Gallery />} />
          <Route path="post-comments" element={<PostComments />} />
          <Route path="creators" element={<Creators />} />
          <Route path="messages" element={<Messages />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
