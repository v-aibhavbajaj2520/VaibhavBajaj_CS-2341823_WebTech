import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

const Discover = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiscover = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/blogs`);
        // Shuffle for random feel if needed, or just use as is
        setBlogs(response.data);
      } catch (error) {
        console.error("Error fetching discovery feed:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDiscover();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-16 py-12">
      <div className="space-y-4">
        <h1 className="text-5xl font-serif font-medium">Discover</h1>
        <p className="text-xl text-muted max-w-2xl">Explore new perspectives from around the community. From quantum physics to the art of coffee.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-12">
          <div className="flex items-center gap-4 mb-8">
            <button className="px-6 py-2 bg-foreground text-background rounded-full text-sm font-medium">For You</button>
            <button className="px-6 py-2 hover:bg-accent rounded-full text-sm font-medium transition-colors">Trending</button>
            <button className="px-6 py-2 hover:bg-accent rounded-full text-sm font-medium transition-colors">Latest</button>
          </div>

          {loading ? (
             <div className="space-y-12">
                {[1,2,3].map(i => (
                  <div key={i} className="animate-pulse space-y-4">
                    <div className="h-4 bg-accent w-1/4 rounded"></div>
                    <div className="h-8 bg-accent w-3/4 rounded"></div>
                    <div className="h-20 bg-accent w-full rounded"></div>
                  </div>
                ))}
             </div>
          ) : (
            <div className="space-y-16">
              {blogs.map((blog: any, index) => (
                <motion.article 
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/blog/${blog.id}`} className="grid md:grid-cols-4 gap-8">
                    <div className="md:col-span-3 space-y-4">
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <div className="w-6 h-6 rounded-full bg-accent"></div>
                        <span className="text-foreground font-medium">{blog.author.name || blog.author.username}</span>
                        <span>•</span>
                        <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h2 className="text-2xl font-serif group-hover:underline">{blog.title}</h2>
                      <p className="text-muted line-clamp-2 leading-relaxed">{blog.content.substring(0, 160)}...</p>
                      <div className="flex items-center gap-6 text-sm text-muted">
                        <span className="bg-accent px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Discovery</span>
                        <span>5 min read</span>
                      </div>
                    </div>
                    <div className="aspect-video bg-accent rounded-sm overflow-hidden order-first md:order-last">
                       {blog.image && <img src={blog.image} className="w-full h-full object-cover" alt={blog.title} />}
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-12">
          <div className="p-8 border border-border rounded-3xl bg-accent/20">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <TrendingUp size={18} /> Trending Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Technology", "Politics", "Mindfulness", "Art", "Design", "Nature", "Space"].map(topic => (
                <span key={topic} className="px-4 py-1.5 bg-background border border-border rounded-full text-xs cursor-pointer hover:border-foreground transition-colors">{topic}</span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted">Who to follow</h3>
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent"></div>
                  <div>
                    <p className="text-sm font-bold">Writer Name</p>
                    <p className="text-xs text-muted">Curator & Thinker</p>
                  </div>
                </div>
                <button className="px-4 py-1 text-xs border border-foreground/20 rounded-full hover:bg-foreground hover:text-background transition-all">Follow</button>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Discover;
