import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface WorkProps {
  onNavigate: (page: any) => void;
}

export default function Work({ onNavigate }: WorkProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "Papilio Studios",
      image: "/Screenshot_2026-05-17_133137.png",
      link: "https://papiliostudios-ws61.vercel.app/"
    },
    {
      id: 2,
      title: "Physics Platform",
      image: "/image.png",
      link: "https://physics-platform-84ui9ft17-123455s-projects.vercel.app/"
    },
    {
      id: 3,
      title: "Project 3",
      image: "/Screenshot_2026-05-17_133137.png",
      link: "https://papiliostudios-ws61.vercel.app/"
    },
    {
      id: 4,
      title: "Project 4",
      image: "/Screenshot_2026-05-17_133137.png",
      link: "https://papiliostudios-ws61.vercel.app/"
    },
    {
      id: 5,
      title: "Project 5",
      image: "/Screenshot_2026-05-17_133137.png",
      link: "https://papiliostudios-ws61.vercel.app/"
    },
    {
      id: 6,
      title: "Project 6",
      image: "/Screenshot_2026-05-17_133137.png",
      link: "https://papiliostudios-ws61.vercel.app/"
    }
  ];

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <main className="page-transition pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="min-h-[calc(100vh-120px)] flex flex-col justify-center">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold font-mono mb-4">Featured Works</h1>
            <p className="text-gray-400 font-mono max-w-2xl mx-auto">
              Check out some of my recent projects and contributions
            </p>
          </div>

          <div className="flex items-center justify-between gap-8">
            {/* Left Arrow */}
            <button
              onClick={prevProject}
              className="flex-shrink-0 p-3 rounded-lg bg-dark-secondary border border-dark-tertiary hover:border-neon hover:bg-dark-tertiary transition-all duration-300 text-gray-300 hover:text-neon"
              aria-label="Previous project"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Project Card */}
            <div className="flex-1 group relative rounded-lg overflow-hidden bg-dark-secondary border border-dark-tertiary hover:border-neon/50 transition-all duration-300 h-96">
              {/* Project Image */}
              <img
                src={currentProject.image}
                alt={currentProject.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="mb-4">
                  <span className="text-neon font-mono text-sm font-semibold">
                    Project {currentIndex + 1} of {projects.length}
                  </span>
                </div>

                <h2 className="text-4xl font-bold font-mono mb-8 text-white">
                  {currentProject.title}
                </h2>

                <button
                  onClick={() => window.open(currentProject.link, '_blank')}
                  className="px-8 py-3 bg-neon text-black font-mono font-semibold rounded hover:bg-neon/90 transition-colors duration-300"
                >
                  View Project
                </button>
              </div>
            </div>

            {/* Right Arrow */}
            <button
              onClick={nextProject}
              className="flex-shrink-0 p-3 rounded-lg bg-dark-secondary border border-dark-tertiary hover:border-neon hover:bg-dark-tertiary transition-all duration-300 text-gray-300 hover:text-neon"
              aria-label="Next project"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-12">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'bg-neon w-8'
                    : 'bg-dark-tertiary w-2 hover:bg-neon/50'
                }`}
                aria-label={`Go to project ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
