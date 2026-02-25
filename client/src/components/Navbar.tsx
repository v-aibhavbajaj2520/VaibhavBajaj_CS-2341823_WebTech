import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Feather, User as UserIcon, Search, PlusCircle, LogOut, X, Settings, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/search-users?query=${searchQuery}`);
      setSearchResults(response.data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -20, opacity: 0, x: '-50%' }}
        animate={{ y: 0, opacity: 1, x: '-50%' }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-6 left-1/2 z-50 glass border border-border/50 rounded-full w-[90%] md:w-[60%]"
      >
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden text-muted hover:text-foreground transition-colors"
            >
              <Menu size={22} />
            </button>
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <Feather size={18} className="text-background" />
              </div>
              <span className="font-serif text-lg md:text-xl font-bold tracking-tight">INK & ECHO</span>
            </Link>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
              <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
              <Link to="/discover" className="hover:text-foreground transition-colors">Discover</Link>
              <Link to="/story" className="hover:text-foreground transition-colors">Our Story</Link>
            </div>

            <div className="h-4 w-[1px] bg-border hidden md:block" />

            <div className="flex items-center gap-3 md:gap-5">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-muted hover:text-foreground transition-colors"
              >
                <Search size={20} />
              </button>
              {user ? (
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <Link to="/create" className="text-muted hover:text-foreground transition-colors flex items-center gap-1">
                      <PlusCircle size={20} />
                      <span className="hidden sm:inline text-sm">Write</span>
                    </Link>
                    <button 
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="w-8 h-8 rounded-full border border-border overflow-hidden bg-accent flex items-center justify-center hover:border-foreground transition-colors"
                    >
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon size={18} />
                      )}
                    </button>
                  </div>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <>
                        <div 
                          className="fixed inset-0 z-[-1]" 
                          onClick={() => setIsUserMenuOpen(false)} 
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-3 w-56 bg-background border border-border rounded-2xl shadow-xl overflow-hidden py-2"
                        >
                          <div className="px-4 py-3 border-b border-border mb-2">
                            <p className="text-sm font-bold">@{user.displayName}</p>
                            <p className="text-xs text-muted truncate">{user.email}</p>
                          </div>
                          <Link 
                            to={`/profile/${user.displayName}`}
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-accent transition-colors"
                          >
                            <UserIcon size={16} /> Profile
                          </Link>
                          <Link 
                            to="/settings"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-accent transition-colors"
                          >
                            <Settings size={16} /> Settings
                          </Link>
                          <div className="h-[1px] bg-border my-2" />
                          <button 
                            onClick={() => {
                              logout();
                              setIsUserMenuOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/5 transition-colors"
                          >
                            <LogOut size={16} /> Sign out
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-1.5 rounded-full border border-foreground/20 hover:border-foreground hover:bg-foreground hover:text-background transition-all text-sm font-medium"
                >
                  Join
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] md:hidden"
          >
            <div 
              className="absolute inset-0 bg-background/60 backdrop-blur-md"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-[280px] bg-background border-r border-border p-6 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-serif text-xl font-bold">Menu</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-accent rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                <Link 
                  to="/" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-foreground transition-colors flex items-center gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-foreground" />
                  Home
                </Link>
                <Link 
                  to="/discover" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-foreground transition-colors flex items-center gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-border" />
                  Discover
                </Link>
                <Link 
                  to="/story" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-foreground transition-colors flex items-center gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-border" />
                  Our Story
                </Link>
              </div>

              <div className="mt-auto pt-6 border-t border-border">
                <p className="text-xs text-muted font-bold uppercase tracking-widest mb-4">Connect</p>
                <div className="flex gap-4">
                  {/* Placeholder for social links or other footer-like items */}
                  <div className="w-10 h-10 rounded-full bg-accent border border-border flex items-center justify-center">
                    <Feather size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/40 backdrop-blur-xl p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl bg-accent border border-border p-8 rounded-3xl shadow-2xl relative"
            >
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-6 right-6 text-muted hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-serif mb-6">Search users</h2>
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
                <input
                  autoFocus
                  type="text"
                  placeholder="Enter username..."
                  className="w-full bg-background border border-border rounded-xl py-4 pl-12 pr-4 text-lg focus:outline-none focus:border-foreground transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>

              <div className="mt-8 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted">
                  {searchQuery ? "Search results" : "Recent searches"}
                </p>
                {searchResults.length > 0 ? (
                  <div className="space-y-4">
                    {searchResults.map((result: any) => (
                      <Link
                        key={result.id}
                        to={`/profile/${result.username}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-4 p-3 hover:bg-background/50 rounded-xl transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-border overflow-hidden">
                          {result.profilePic ? (
                            <img src={result.profilePic} alt={result.username} className="w-full h-full object-cover" />
                          ) : (
                            <UserIcon size={20} className="text-muted" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold">@{result.username}</p>
                          <p className="text-sm text-muted">{result.name || "Member"}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-muted">
                    {searchQuery ? "No users found matching your search." : "Type to search for users by their unique username."}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
