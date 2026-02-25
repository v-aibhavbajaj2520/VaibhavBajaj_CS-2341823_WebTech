import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Send, Phone, Clock } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formState);
    alert('Thank you for reaching out! Our keepers will respond to your echo soon.');
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-4 mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif font-medium"
            >
              Connect with the <span className="italic">Echo.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted text-lg max-w-2xl mx-auto"
            >
              Have a question, feedback, or just want to share a thought? 
              Our keepers are always listening.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-12 gap-12 items-start">
            {/* Contact Info */}
            <div className="md:col-span-5 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass p-8 rounded-[2.5rem] space-y-8"
              >
                <div className="space-y-6">
                  <h3 className="text-xl font-serif font-bold">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group cursor-pointer">
                      <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-50">Email</p>
                        <p className="font-medium">hello@inkandecho.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group cursor-pointer">
                      <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-50">Phone</p>
                        <p className="font-medium">+1 (555) 123-4567</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group cursor-pointer">
                      <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-50">Studio</p>
                        <p className="font-medium">123 Digital Lane, Minimalist Valley</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-border/50">
                  <div className="flex items-center gap-3 text-sm text-muted">
                    <Clock size={16} />
                    <span>Always open for your thoughts</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="p-8 bg-foreground text-background rounded-[2.5rem] space-y-4"
              >
                <MessageSquare size={32} />
                <h4 className="text-xl font-serif font-bold italic">Community Guidelines</h4>
                <p className="text-sm opacity-80 leading-relaxed">
                  Before reaching out, check our guidelines. We believe in respectful,
                  deep conversations that elevate the human experience.
                </p>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="md:col-span-7"
            >
              <form onSubmit={handleSubmit} className="glass p-10 rounded-[2.5rem] space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Your Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-foreground transition-colors"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Your Email</label>
                    <input 
                      required
                      type="email" 
                      placeholder="jane@example.com"
                      className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-foreground transition-colors"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Subject</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Feedback regarding..."
                    className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-foreground transition-colors"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Message</label>
                  <textarea 
                    required
                    rows={6}
                    placeholder="Your echo starts here..."
                    className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-foreground transition-colors resize-none"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-foreground text-background rounded-2xl font-bold flex items-center justify-center gap-3 group"
                >
                  Send your Echo
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
