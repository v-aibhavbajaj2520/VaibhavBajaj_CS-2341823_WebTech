import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BlogDetail from './pages/BlogDetail';
import Profile from './pages/Profile';
import CreateBlog from './pages/CreateBlog';
import Login from './pages/Login';
import Join from './pages/Join';
import Discover from './pages/Discover';
import OurStory from './pages/OurStory';
import Settings from './pages/Settings';
import Contact from './pages/Contact';

import { GoogleOAuthProvider } from '@react-oauth/google';

function App() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main className="container mx-auto px-4 pt-24">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/discover" element={<Discover />} />
                <Route path="/story" element={<OurStory />} />
                <Route path="/blog/:id" element={<BlogDetail />} />
                <Route path="/profile/:username" element={<Profile />} />
                <Route path="/create" element={<CreateBlog />} />
                <Route path="/login" element={<Login />} />
                <Route path="/join" element={<Join />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

      export default App;
