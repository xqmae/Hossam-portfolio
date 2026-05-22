import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Services from './pages/Services';
import Resume from './pages/Resume';
import Work from './pages/Work';
import Contact from './pages/Contact';
import PageTransition from './components/PageTransition';

type PageType = 'home' | 'services' | 'resume' | 'work' | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavClick = (page: PageType) => {
    if (page !== currentPage) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentPage(page);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const pages: Record<PageType, React.ReactNode> = {
    home: <Home onNavigate={handleNavClick} />,
    services: <Services onNavigate={handleNavClick} />,
    resume: <Resume onNavigate={handleNavClick} />,
    work: <Work onNavigate={handleNavClick} />,
    contact: <Contact onNavigate={handleNavClick} />,
  };

  return (
    <div className="min-h-screen bg-dark overflow-hidden">
      <Navigation currentPage={currentPage} onNavigate={handleNavClick} />
      <PageTransition isExiting={isTransitioning}>
        {pages[currentPage]}
      </PageTransition>
      <Analytics />
    </div>
  );
}

export default App;
