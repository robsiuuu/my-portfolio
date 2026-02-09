import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm safe-top">
      <div className="container-responsive"> {/* Use responsive container */}
        <div className="flex items-center justify-between h-14 md:h-16">
          
          {/* Logo - Responsive size */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl md:text-2xl font-bold text-primary"
          >
            Portfolio
          </motion.div>

          {/* Desktop Menu - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-primary transition-colors text-sm lg:text-base"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/src/assets/Robertson_Siu_Resume.pdf"
              download="Robertson_Siu_Resume.pdf"
              className="btn-primary flex items-center gap-1 lg:gap-2 text-sm lg:text-base"
            >
              <Download className="w-4 h-4 lg:w-5 lg:h-5" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t shadow-lg"
        >
          <div className="container-responsive py-4">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="py-3 text-gray-700 hover:text-primary transition-colors border-b border-gray-100 text-base"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/src/assets/Robertson_Siu_Resume.pdf"
                download="Robertson_Siu_Resume.pdf"
                className="btn-primary flex items-center justify-center gap-2 py-3 mt-2 text-base"
                onClick={() => setIsOpen(false)}
              >
                <Download size={20} />
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;