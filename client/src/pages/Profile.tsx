import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, User as UserIcon, PenTool, Edit3, Camera, Globe, Twitter, Github, Linkedin, 
  X, Plus, Save, Loader2 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { uploadToCloudinary } from '../utils/cloudinary';
import axios from 'axios';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser, login } = useAuth();
  const [activeTab, setActiveTab] = useState('blogs');
  const [profileUser, setProfileUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [editForm, setEditForm] = useState({
    name: '',
    bio: '',
    profilePic: '',
    socials: [] as { platform: string, url: string }[]
  });

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const resp = await axios.get(`${import.meta.env.VITE_API_URL}/api/users/${username}`);
      setProfileUser(resp.data);
      setEditForm({
        name: resp.data.name || '',
        bio: resp.data.bio || '',
        profilePic: resp.data.profilePic || '',
        socials: resp.data.socials || []
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!currentUser) return alert("Please login to follow");
    try {
      if (isFollowing) {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/unfollow`, {
          followerId: currentUser.uid,
          followingId: profileUser.id
        });
        setIsFollowing(false);
        setProfileUser((prev: any) => ({ ...prev, followerCount: prev.followerCount - 1 }));
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/follow`, {
          followerId: currentUser.uid,
          followingId: profileUser.id
        });
        setIsFollowing(true);
        setProfileUser((prev: any) => ({ ...prev, followerCount: prev.followerCount + 1 }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addSocial = () => {
    setEditForm(prev => ({
      ...prev,
      socials: [...prev.socials, { platform: 'Twitter', url: '' }]
    }));
  };

  const removeSocial = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      socials: prev.socials.filter((_, i) => i !== index)
    }));
  };

  const updateSocial = (index: number, field: 'platform' | 'url', value: string) => {
    const newSocials = [...editForm.socials];
    newSocials[index] = { ...newSocials[index], [field]: value };
    setEditForm(prev => ({ ...prev, socials: newSocials }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUpdating(true);
      try {
        const url = await uploadToCloudinary(file);
        setEditForm(prev => ({ ...prev, profilePic: url }));
      } catch (err) {
        alert("Upload failed");
      } finally {
        setUpdating(false);
      }
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const resp = await axios.put(`${import.meta.env.VITE_API_URL}/api/users/${profileUser.id}`, editForm);
      setProfileUser(resp.data);
      
      // If updating own profile, sync with context
      if (profileUser.id === currentUser?.uid) {
        const token = localStorage.getItem('ink-echo-token');
        login({
          token: token!,
          user: {
            ...currentUser!,
            photoURL: resp.data.profilePic,
            name: resp.data.name
          }
        });
      }
      
      setIsEditing(false);
    } catch (err) {
      alert("Update failed");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-foreground border-t-transparent rounded-full animate-spin" /></div>;
  if (!profileUser) return <div className="text-center py-20 text-muted">Profile not found.</div>;

  const isOwnProfile = currentUser?.uid === profileUser.id;

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row gap-12 items-start md:items-center border-b border-border pb-12">
        <div className="relative group">
          <div
            className="w-32 h-32 md:w-44 md:h-44 bg-accent rounded-full border-4 border-background overflow-hidden relative shadow-2xl transition-all"
          >
            {profileUser.profilePic ? (
              <img src={profileUser.profilePic} className="w-full h-full object-cover" alt={profileUser.username} />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-neutral-800 to-neutral-600 flex items-center justify-center">
                <span className="text-4xl font-serif text-white/50">{profileUser.username[0].toUpperCase()}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div>
              <h1 className="text-4xl font-serif mb-1">{profileUser.name || profileUser.username}</h1>
              <p className="text-muted text-sm">@{profileUser.username}</p>
            </div>
            <div className="flex gap-4">
              {isOwnProfile ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-8 py-2.5 border border-border rounded-full font-bold text-sm hover:bg-accent transition-all flex items-center gap-2"
                >
                  <Edit3 size={16} /> Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={handleFollow}
                    className={`px-8 py-2.5 rounded-full font-bold text-sm transition-all ${isFollowing ? 'border border-border text-muted hover:text-red-500 hover:border-red-500 hover:bg-red-500/5' : 'bg-foreground text-background hover:scale-[1.02]'}`}
                  >
                    {isFollowing ? 'Unfollow' : 'Follow'}
                  </button>
                  <button className="px-6 py-2 border border-border rounded-full font-medium text-sm hover:bg-accent transition-colors">Message</button>
                </>
              )}
            </div>
          </div>

          <p className="text-lg text-muted max-w-xl leading-relaxed italic">
            {profileUser.bio || "No bio yet. This soul is still finding their echo..."}
          </p>

          <div className="flex gap-10 text-sm">
            <div className="flex items-center gap-1 group cursor-pointer">
              <span className="font-bold text-2xl text-foreground group-hover:scale-110 transition-transform">{profileUser.followerCount || 0}</span>
              <span className="text-muted tracking-widest text-[10px] uppercase font-bold ml-1">Followers</span>
            </div>
            <div className="flex items-center gap-1 group cursor-pointer">
              <span className="font-bold text-2xl text-foreground group-hover:scale-110 transition-transform">{profileUser.followingCount || 0}</span>
              <span className="text-muted tracking-widest text-[10px] uppercase font-bold ml-1">Following</span>
            </div>
            <div className="flex items-center gap-1 group cursor-pointer">
              <span className="font-bold text-2xl text-foreground group-hover:scale-110 transition-transform tracking-tighter">{profileUser.postCount || 0}</span>
              <span className="text-muted tracking-widest text-[10px] uppercase font-bold ml-1">Posts</span>
            </div>
          </div>

          {profileUser.socials?.length > 0 && (
            <div className="flex gap-4 pt-2">
              {profileUser.socials.map((social: any, idx: number) => {
                const Icon = ({
                  Twitter: Twitter,
                  Github: Github,
                  LinkedIn: Linkedin,
                  Portfolio: Globe,
                  Website: Globe
                } as any)[social.platform] || Globe;
                return (
                  <a 
                    key={idx} 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 border border-border rounded-xl text-muted hover:text-foreground hover:border-foreground transition-all"
                    title={social.platform}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Profile Edit Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl bg-background border border-border p-8 rounded-[2.5rem] shadow-2xl space-y-8 my-8"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-serif">Refine Profile</h2>
                <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-accent rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-8">
                <div className="flex items-center gap-8 bg-accent/10 p-6 rounded-3xl">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-border bg-background">
                      {editForm.profilePic ? (
                        <img src={editForm.profilePic} className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon className="w-full h-full p-6 text-muted" />
                      )}
                    </div>
                    <label className="absolute -bottom-2 -right-2 p-2 bg-foreground text-background rounded-full cursor-pointer hover:scale-110 transition-transform">
                      <Camera size={14} />
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm uppercase tracking-widest text-muted mb-1">Profile Photo</h3>
                    <p className="text-xs text-muted/60">Upload a square image for best look.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Full Name</label>
                    <input
                      className="w-full bg-accent/20 border border-border rounded-xl py-3 px-4 focus:outline-none focus:border-foreground"
                      value={editForm.name}
                      onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Bio</label>
                    <input
                      className="w-full bg-accent/20 border border-border rounded-xl py-3 px-4 focus:outline-none focus:border-foreground"
                      value={editForm.bio}
                      onChange={e => setEditForm({ ...editForm, bio: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Connected Links</label>
                    <button 
                      type="button"
                      onClick={addSocial}
                      className="flex items-center gap-1 text-[10px] font-bold uppercase bg-foreground text-background px-3 py-1 rounded-full hover:scale-105 transition-transform"
                    >
                      <Plus size={12} /> Add Link
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {editForm.socials.map((social, idx) => (
                      <div key={idx} className="flex gap-2 items-center bg-accent/10 border border-border p-2 rounded-2xl">
                        <select 
                          className="bg-transparent text-black dark:text-white text-sm font-bold focus:outline-none px-2"
                          value={social.platform}
                          onChange={(e) => updateSocial(idx, 'platform', e.target.value)}
                        >
                          <option className="text-black bg-white">Twitter</option>
                          <option className="text-black bg-white">Github</option>
                          <option className="text-black bg-white">LinkedIn</option>
                          <option className="text-black bg-white">Portfolio</option>
                          <option className="text-black bg-white">Website</option>
                        </select>
                        <input 
                          placeholder="URL"
                          className="flex-1 bg-transparent text-black dark:text-white text-sm focus:outline-none"
                          value={social.url}
                          onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                        />
                        <button 
                          type="button"
                          onClick={() => removeSocial(idx)}
                          className="p-2 text-muted hover:text-red-500 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    disabled={updating}
                    type="submit" 
                    className="flex-1 py-4 bg-foreground text-background rounded-full font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
                  >
                    {updating ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    Save Identity
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setIsEditing(false)} 
                    className="flex-1 py-4 border border-border rounded-full font-bold hover:bg-accent"
                  >
                    Discard Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <section className="mt-12">
        <div className="flex items-center gap-8 border-b border-border mb-8">
          {[
            { id: 'blogs', label: 'Blogs', icon: PenTool },
            { id: 'followers', label: 'Echoes (Followers)', icon: Users }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-4 text-sm font-medium transition-all relative ${activeTab === tab.id ? 'text-foreground' : 'text-muted hover:text-foreground'}`}
            >
              <tab.icon size={16} />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
              )}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {activeTab === 'blogs' && (profileUser.blogs?.length > 0 ? profileUser.blogs.map((blog: any) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 border border-border rounded-2xl group hover:border-foreground/50 transition-colors"
            >
              <div className="text-xs text-muted mb-2 uppercase tracking-widest">{new Date(blog.createdAt).toLocaleDateString()}</div>
              <h3 className="text-2xl font-serif mb-4 group-hover:underline">{blog.title}</h3>
              <p className="text-sm text-muted mb-6 line-clamp-2">{blog.content.replace(/<[^>]*>/g, '')}</p>
              <div className="flex justify-between items-center">
                <span className="px-2 py-0.5 bg-accent text-[10px] rounded uppercase font-bold">Published</span>
              </div>
            </motion.div>
          )) : (
            <div className="col-span-2 text-center py-10 text-muted italic">No stories published yet.</div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Profile;
