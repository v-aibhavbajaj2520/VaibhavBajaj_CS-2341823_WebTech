import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        skewY: 5,
        stagger: 0.1
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const featuredBlogs = [
    {
      id: 1,
      title: "The Architecture of Silence: Designing for Distraction-Free Thought",
      excerpt: "In an era of notifications, silence is the ultimate luxury. We explore how digital spaces can embrace negative space...",
      author: "Alex Rivera",
      date: "Oct 12",
      readTime: "8 min",
      tags: ["Design", "Psychology"]
    },
    {
      id: 2,
      title: "Quantum Consciousness and the Ink of Reality",
      excerpt: "What if our thoughts were merely ripples on the surface of a deep, dark ocean? Bridging the gap between physics and prose...",
      author: "Sarah Chen",
      date: "Oct 10",
      readTime: "12 min",
      tags: ["Science", "Philosophy"]
    }
  ];

  return (
    <div ref={heroRef} className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex flex-col justify-center border-b border-border pb-20">
        <div className="overflow-hidden">
          <h1 ref={textRef} className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] tracking-tighter">
            Where Thought <br />
            Finds its <span className="italic font-light">Echo.</span>
          </h1>
        </div>
        <p className="mt-8 text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
          The premium space for thinkers, writers, and students. Experience blogs that resonate, connect, and transform into knowledge.
        </p>
        <div className="mt-10 flex gap-4">
          <Link to="/discover" className="px-8 py-3 bg-foreground text-background font-medium rounded-full hover:scale-105 transition-transform">
            Start Reading
          </Link>
          <Link to="/story" className="px-8 py-3 border border-foreground/20 rounded-full hover:bg-accent transition-colors">
            Our Story
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-8 space-y-12">
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted border-b border-border pb-4">
            Recent Echoes
          </h3>
          <div className="space-y-16">
            {featuredBlogs.map((blog) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <Link to={`/blog/${blog.id}`}>
                  <div className="flex justify-between items-start gap-6">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <span className="text-foreground font-medium">{blog.author}</span>
                        <span>•</span>
                        <span>{blog.date}</span>
                      </div>
                      <h2 className="text-3xl font-serif group-hover:underline transition-all">
                        {blog.title}
                      </h2>
                      <p className="text-muted leading-relaxed line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted">
                        <span className="px-2 py-0.5 bg-accent rounded text-[10px] uppercase font-bold tracking-wider">
                          {blog.tags[0]}
                        </span>
                        <span>{blog.readTime} read</span>
                        <Star size={14} className="fill-muted" />
                      </div>
                    </div>
                    <div className="w-32 h-32 md:w-48 md:h-48 bg-accent overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all">
                      <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900 border border-border" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-4 space-y-12">
          <div className="p-8 border border-border rounded-xl space-y-4">
            <h4 className="font-bold">The Study Mode (USP)</h4>
            <p className="text-sm text-muted leading-relaxed">
              Every blog on Ink & Echo can be toggled into a conceptual map. Perfect for students looking to visualize complex arguments.
            </p>
            <button className="text-sm font-medium flex items-center gap-1 group">
              Try it now <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted">Recommended Topics</h4>
            <div className="flex flex-wrap gap-2">
              {["Quantum", "Design", "Philosophy", "React", "Art", "Science"].map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-accent/50 rounded-full text-xs hover:bg-accent transition-colors cursor-pointer border border-border">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </div>
  );
};

export default Home;
