import { useState } from 'react';
import { motion } from 'framer-motion';
import { Feather, ArrowRight, Eye, Plus, Loader2, X } from 'lucide-react';
import { uploadToCloudinary } from '../utils/cloudinary';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateBlog = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploading(true);
      try {
        const uploadPromises = Array.from(files).map(file => uploadToCloudinary(file));
        const urls = await Promise.all(uploadPromises);
        setImages(prev => [...prev, ...urls]);
      } catch (error) {
        alert("Upload failed. Check your connection or Cloudinary settings.");
      } finally {
        setUploading(false);
      }
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handlePublish = async () => {
    if (!title || !content) return alert("Title and content are required.");
    if (!user) return alert("Please log in to publish.");

    setLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/blogs`, {
        title,
        content,
        images,
        authorId: user.uid
      });
      navigate('/');
    } catch (error: any) {
      alert(error.response?.data?.error || "Publishing failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center">
            <Feather size={20} />
          </div>
          <div>
            <span className="text-sm font-serif italic text-muted">Draft by @{user?.displayName || 'user'}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPreview(!isPreview)}
            className="flex items-center gap-2 text-sm font-medium hover:text-foreground transition-colors text-muted"
          >
            <Eye size={18} /> {isPreview ? 'Edit' : 'Preview'}
          </button>
          <button
            onClick={handlePublish}
            disabled={loading}
            className="px-6 py-2 bg-foreground text-background rounded-full font-bold text-sm flex items-center gap-2 group disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish"}
            {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </div>
      </header>

      {!isPreview ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted">Story Images</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((url, idx) => (
                <div key={idx} className="relative aspect-video rounded-xl overflow-hidden group border border-border">
                  <img src={url} alt="Post" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(idx)}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              <div className="relative aspect-video bg-accent/20 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center hover:bg-accent/30 transition-colors cursor-pointer">
                {uploading ? (
                  <Loader2 className="animate-spin text-muted" />
                ) : (
                  <>
                    <Plus className="text-muted mb-1" size={24} />
                    <span className="text-[10px] text-muted font-bold uppercase text-center px-2">Add Story Photo</span>
                  </>
                )}
                <input
                  type="file"
                  onChange={handleImageUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept="image/*"
                  multiple
                />
              </div>
            </div>
          </div>

          <textarea
            autoFocus
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent text-5xl md:text-7xl font-serif font-medium focus:outline-none placeholder:text-neutral-800 resize-none h-auto"
          />
          <textarea
            placeholder="Tell your story..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-transparent text-xl md:text-2xl font-serif focus:outline-none placeholder:text-neutral-800 min-h-[400px] leading-relaxed"
          />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {images.length > 0 && (
            <div className="grid gap-4">
              <img src={images[0]} alt="Hero" className="w-full h-[50vh] object-cover rounded-3xl" />
              <div className="grid grid-cols-4 gap-4">
                {images.slice(1).map((url, i) => (
                  <img key={i} src={url} className="w-full h-32 object-cover rounded-xl" />
                ))}
              </div>
            </div>
          )}
          <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[1.1]">{title || 'Untitled Story'}</h1>
          <div className="prose prose-invert prose-2xl max-w-none">
            <p className="text-2xl leading-relaxed text-muted font-serif italic whitespace-pre-wrap">
              {content || 'Your story starts here...'}
            </p>
          </div>
        </motion.div>
      )}

      <footer className="fixed bottom-0 left-0 right-0 p-4 glass border-t border-border/50 hidden md:flex items-center justify-center gap-12 text-[10px] text-muted font-bold uppercase tracking-[0.2em] z-50">
        <span>Format: **bold**</span>
        <span>_italic_</span>
        <span>[link](url)</span>
        <span className="text-foreground/40">Story mode: AI Analysis ready</span>
      </footer>
    </div>
  );
};

export default CreateBlog;
