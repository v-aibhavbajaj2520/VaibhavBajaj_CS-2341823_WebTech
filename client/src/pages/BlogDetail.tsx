import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Share2, ChevronLeft, MessageSquare, Handshake } from 'lucide-react';

const BlogDetail = () => {
  const [studyMode, setStudyMode] = useState(false);

  // Mock content
  const blog = {
    title: "The Architecture of Silence",
    author: "Alex Rivera",
    date: "Oct 12, 2023",
    content: [
      "Silence is not simply the absence of noise. In the context of digital design, it is the deliberate preservation of cognitive space. When we strip away the non-essential, we allow the core message to resonate with the reader's own internal frequency.",
      "Consider the modern interface: a cacophony of red dots, jumping banners, and auto-playing videos. This is not interaction; it is an assault on attention. Ink & Echo was built as a rebuttal to this trend.",
      "The 'Echo' in our name refers to the way a piece of knowledge continues to vibrate in the mind long after the screen is off. To achieve this, we must design for focus."
    ],
    nodes: [
      { id: 1, label: "Digital Silence", x: -100, y: -50 },
      { id: 2, label: "Cognitive Space", x: 100, y: -80 },
      { id: 3, label: "Attention Economy", x: -50, y: 100 },
      { id: 4, label: "Echo Effect", x: 120, y: 80 }
    ]
  };

  return (
    <div className="max-w-4xl mx-auto pb-32">
      <div className="flex items-center justify-between mb-12">
        <button onClick={() => window.history.back()} className="flex items-center gap-2 text-muted hover:text-foreground transition-colors group">
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setStudyMode(!studyMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${studyMode ? 'bg-foreground text-background border-foreground' : 'border-border hover:border-foreground'}`}
          >
            <BookOpen size={18} />
            <span className="text-sm font-medium">{studyMode ? 'Close Study Mode' : 'Study Mode (USP)'}</span>
          </button>
          <button className="p-2 border border-border rounded-full hover:border-foreground transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!studyMode ? (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-12"
          >
            <header className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-serif leading-tight">{blog.title}</h1>
              <div className="flex items-center gap-4 py-6 border-y border-border">
                <div className="w-12 h-12 bg-accent rounded-full" />
                <div>
                  <div className="font-medium">{blog.author}</div>
                  <div className="text-sm text-muted">{blog.date} • 8 min read</div>
                </div>
                <button className="ml-auto px-4 py-1.5 bg-foreground text-background text-xs font-bold rounded-full">
                  Follow
                </button>
              </div>
            </header>

            <article className="prose prose-invert prose-lg max-w-none space-y-8">
              {blog.content.map((p, i) => (
                <p key={i} className="text-xl leading-relaxed text-foreground/90 font-serif">
                  {p}
                </p>
              ))}
            </article>

            <footer className="mt-20 pt-10 border-t border-border flex items-center justify-between">
               <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
                    <Handshake size={20} /> <span>1.2k</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
                    <MessageSquare size={20} /> <span>48</span>
                  </button>
               </div>
            </footer>
          </motion.div>
        ) : (
          <motion.div
            key="study"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative h-[600px] bg-accent/20 border border-border rounded-3xl overflow-hidden flex items-center justify-center"
          >
            <div className="absolute inset-0 pattern-dots" />
            <div className="relative w-full h-full">
               {blog.nodes.map((node) => (
                 <motion.div
                   key={node.id}
                   drag
                   dragConstraints={{ left: -300, right: 300, top: -200, bottom: 200 }}
                   className="absolute bg-foreground text-background p-6 rounded-2xl cursor-move shadow-2xl"
                   style={{ left: `calc(50% + ${node.x}px)`, top: `calc(50% + ${node.y}px)` }}
                   whileHover={{ scale: 1.1 }}
                   whileTap={{ scale: 0.9 }}
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                 >
                   <div className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1">Concept</div>
                   <div className="font-serif text-lg leading-tight">{node.label}</div>
                 </motion.div>
               ))}
               
               <div className="absolute top-10 left-10 text-muted max-w-xs text-sm italic">
                  Drag the concepts to understand the relationship between ideas. This is your personalized knowledge map for this blog.
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogDetail;
