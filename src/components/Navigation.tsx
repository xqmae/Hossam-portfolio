import { Code2, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'resume', label: 'Resume' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-dark-tertiary">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
          <Code2 size={24} className="text-neon" />
          <span className="text-xl md:text-2xl font-bold font-mono">Hossam.</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link font-mono text-sm ${currentPage === item.id ? 'active text-neon' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop Hire me Button */}
        <button
          onClick={() => handleNavClick('contact')}
          className="hidden md:block btn-primary text-sm font-mono"
        >
          Hire me
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-neon"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark border-b border-dark-tertiary">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left py-2 px-4 font-mono text-sm rounded transition-colors ${
                  currentPage === item.id
                    ? 'bg-neon text-black'
                    : 'text-gray-300 hover:bg-dark-tertiary'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-2 px-4 btn-primary text-sm font-mono mt-2"
            >
              Hire me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
