import { motion } from 'framer-motion';
import { Feather, Twitter, Github, Linkedin, Mail, ExternalLink, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Echoes',
      links: [
        { label: 'All Stories', href: '/discover' },
        { label: 'Our Story', href: '/story' },
        { label: 'Write', href: '/create' },
        { label: 'Top Writers', href: '/discover' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/story' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Settings', href: '/settings' },
        { label: 'Join Community', href: '/join' },
      ]
    },
    {
      title: 'Community',
      links: [
        { label: 'Help Center', href: '/contact' },
        { label: 'Guidelines', href: '/story' },
        { label: 'Discover', href: '/discover' },
        { label: 'RSS Feed', href: '#' },
      ]
    }
  ];

  return (
    <footer className="mt-24 border-t border-border bg-accent/5 pt-20 pb-10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <Feather size={20} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">INK & ECHO</span>
            </Link>
            <p className="text-muted text-lg leading-relaxed max-w-sm">
              Cultivating a space for deep thinkers and soulful storytellers. 
              Join our community and let your thoughts echo across the digital void.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:text-foreground hover:border-foreground transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/80">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link 
                      to={link.href} 
                      className="text-muted text-sm hover:text-foreground hover:translate-x-1 transition-all inline-block flex items-center gap-2 group"
                    >
                      {link.label}
                      <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter / Bottom Section */}
        <div className="border-t border-border/50 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center md:justify-start gap-8 text-[10px] font-bold uppercase tracking-widest text-muted">
             <span>© {currentYear} Ink & Echo Inc.</span>
             <span className="hover:text-foreground cursor-pointer transition-colors">Digital Identity</span>
             <span className="hover:text-foreground cursor-pointer transition-colors">Minimalism Certified</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted group cursor-pointer hover:text-foreground transition-colors">
            <span>Built with precision and passion</span>
            <ExternalLink size={12} className="group-hover:translate-y-[-2px] transition-transform" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
