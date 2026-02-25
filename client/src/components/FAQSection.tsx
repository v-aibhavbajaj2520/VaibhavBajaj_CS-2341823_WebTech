import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, Sparkles, MessageCircle, Bug } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What makes Ink & Echo different from other platforms?",
      answer: "We focus on digital minimalism and high-quality storytelling. Our tools are designed to remove distractions, letting you focus on the 'Echo'—the core message of your writing.",
      icon: Sparkles
    },
    {
      question: "How do I upload multiple images to my stories?",
      answer: "When writing a blog, use the 'Add Photo' area. You can select multiple files at once or add them one by one. They'll be automatically optimized and stored in your digital library.",
      icon: MessageCircle
    },
    {
      question: "Can I change my username or digital profile?",
      answer: "Absolutely. Head over to 'Settings' from your profile menu. You can change your display name, bio, and even your digital identity markers anytime.",
      icon: HelpCircle
    },
    {
      question: "Is there a limit to how much I can write?",
      answer: "No. Ink & Echo is a space for both ephemeral thoughts and epic tales. Whether it's a 100-word poem or a 5,000-word analysis, your voice has a home here.",
      icon: Bug
    }
  ];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Header Section */}
          <div className="lg:w-1/3 space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              Curious about the <span className="italic">Echo?</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Find answers to common questions about navigating our digital storytelling space. 
              Still lost? Reach out to our keepers.
            </p>
            <Link to="/contact">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-accent text-foreground border border-border rounded-2xl font-bold flex items-center gap-3 w-fit"
              >
                Contact Support 
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              </motion.button>
            </Link>
          </div>

          {/* Accordion Section */}
          <div className="lg:w-2/3 space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`border border-border rounded-[2rem] overflow-hidden transition-all duration-500 ${openIndex === idx ? 'bg-accent/30 border-foreground/20' : 'bg-transparent hover:bg-accent/10'}`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-8 py-7 flex items-center justify-between text-left group"
                >
                  <div className="flex items-center gap-6">
                    <div className={`p-3 rounded-2xl transition-all duration-500 ${openIndex === idx ? 'bg-foreground text-background scale-110' : 'bg-accent text-muted group-hover:text-foreground'}`}>
                      <faq.icon size={20} />
                    </div>
                    <span className="text-lg md:text-xl font-serif font-medium">{faq.question}</span>
                  </div>
                  <div className={`p-2 rounded-full border border-border transition-all duration-500 ${openIndex === idx ? 'rotate-180 bg-foreground text-background border-transparent' : 'rotate-0 text-muted'}`}>
                    {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-8 pb-8 pl-24 text-muted text-lg leading-relaxed italic">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
