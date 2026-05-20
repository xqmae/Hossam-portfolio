import { useState, useRef } from 'react';

interface ResumeProps {
  onNavigate: (page: any) => void;
}

type TabType = 'experience' | 'education' | 'skills' | 'about';

export default function Resume({ onNavigate }: ResumeProps) {
  const [activeTab, setActiveTab] = useState<TabType>('experience');
  const contentRef = useRef<HTMLDivElement>(null);

  const tabs: { id: TabType; label: string }[] = [
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About me' },
  ];

  const experiences = [
    { date: '2025 - Present', title: 'Software & Cloud Engineer', company: 'Independent Contractor & Projects' },
    { date: '2024 - 2025', title: 'Backend & Systems Developer', company: 'Academic & Engineering Initiatives' },
    { date: '2025 - 2025', title: 'Web Development Tranining', company: 'Gates soft' },
  ];
  const education = [
    { year: '2021 - Present', title: 'B.Sc. in Computer Engineering', school: 'Arab Academy for Science, Technology and Maritime Transport (AASTMT)' },
    { year: '2024', title: 'Advanced Full-Stack ', school: 'Specialized Tech Training' },
    { year: '2023', title: 'Object-Oriented Programming & Data Structures Certification', school: 'Engineering Academy' },
  ];

  const skills = [
    { name: 'Java', icon: '/java.png' },
    { name: 'Next.js', icon: '/nextdotjs (2).svg' },
    { name: 'TypeScript', icon: '/typescript.svg' },
    { name: 'React.js', icon: '/react (2).svg' },
    { name: 'Python', icon: '/python.svg' },
    { name: 'PostgreSQL', icon: '/postgresql.svg' },
    { name: 'Tailwindcss', icon: '/tailwindcss (1).svg' },
    { name: 'HTML5', icon: '/html5 (1).svg' },
    { name: 'CSS3', icon: '/css (1).svg' },
    { name: 'Figma', icon: '/figma.png' },
  ];

  const aboutInfo = [
    { label: 'Name', value: 'Hossam Elessawi' },
    { label: 'Specialization', value: 'Software Engineering' },
    { label: 'Nationality', value: 'Egyptian' },
    { label: 'Freelance', value: 'Available' },
    { label: 'Phone', value: '+20 1021492361' },
    { label: 'Email', value: 'Hossamelessawi77@email.com' },
    { label: 'Languages', value: 'English, Arabic' },
  ];

  return (
    <main className="page-transition pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 min-h-[calc(100vh-120px)]">
          {/* Left Column */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold font-mono">Why hire me?</h2>
            <p className="text-gray-400 text-lg leading-relaxed font-mono">
              I apply rigorous engineering principles to build secure, scalable, and high-performance digital products that solve complex technical problems.
            </p>

            <div className="space-y-3">
              {tabs.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => {
                    setActiveTab(id);
                    setTimeout(() => {
                      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  }}
                  className={`w-full py-3 px-6 rounded text-sm font-mono font-semibold transition-all duration-300 ${
                    activeTab === id
                      ? 'bg-neon text-black'
                      : 'bg-dark-tertiary hover:bg-dark-secondary text-gray-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div ref={contentRef} className="space-y-8">
            {activeTab === 'experience' && (
              <>
                <div>
                  <h3 className="text-2xl font-bold font-mono mb-2">My experience</h3>
                  <p className="text-gray-400 font-mono text-sm">
                    A timeline of building reliable backend architectures, full-stack systems, and optimized software applications since 2023.
                  </p>
                </div>
                <div className="space-y-8 relative">
                  {experiences.map(({ date, title, company }, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-neon to-neon/30"></div>
                      <div className="pl-6">
                        <p className="text-neon text-sm font-mono font-semibold">{date}</p>
                        <h4 className="text-lg font-bold font-mono mt-1 text-white">{title}</h4>
                        <p className="text-gray-400 text-sm font-mono">• {company}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'education' && (
              <>
                <div>
                  <h3 className="text-2xl font-bold font-mono mb-2">My education</h3>
                  <p className="text-gray-400 font-mono text-sm">
                    My academic foundation in computer engineering and continuous technical specialization.
                  </p>
                </div>
                <div className="space-y-8 relative">
                  {education.map(({ year, title, school }, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-neon to-neon/30"></div>
                      <div className="pl-6">
                        <p className="text-neon text-sm font-mono font-semibold">{year}</p>
                        <h4 className="text-lg font-bold font-mono mt-1 text-white">{title}</h4>
                        <p className="text-gray-400 text-sm font-mono">• {school}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'skills' && (
              <>
                <div>
                  <h3 className="text-2xl font-bold font-mono mb-2">My skills</h3>
                  <p className="text-gray-400 font-mono text-sm">
                    The core languages, frameworks, and engineering tools I use to build robust software architecture.
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-6">
                  {skills.map(({ name, icon }, idx) => (
                    <SkillIcon key={idx} name={name} icon={icon} />
                  ))}
                </div>
              </>
            )}

            {activeTab === 'about' && (
              <>
                <div>
                  <h3 className="text-2xl font-bold font-mono mb-2">About me</h3>
                  <p className="text-gray-400 font-mono text-sm">
                    A brief overview of my personal details and professional availability.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {aboutInfo.map(({ label, value }, idx) => (
                    <div key={idx}>
                      <p className="text-gray-400 text-sm font-mono mb-1">{label}</p>
                      <p className="text-white font-mono font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function SkillIcon({ name, icon }: { name: string; icon: string }) {
  const [showLabel, setShowLabel] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3 cursor-pointer group">
      <div className="relative">
        <div
          className="aspect-square bg-[#232329] rounded-xl flex items-center justify-center hover:border-neon/50 transition-all duration-300 group-hover:scale-110 border border-transparent group-hover:border-neon/50 p-4"
          onMouseEnter={() => setShowLabel(true)}
          onMouseLeave={() => setShowLabel(false)}
        >
          <img src={icon} alt={name} className="w-full h-full object-contain" />
        </div>
        {showLabel && (
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-gray-700 text-white text-xs font-mono px-2 py-1 rounded">
            {name}
          </div>
        )}
      </div>
      <p className="text-gray-300 text-xs font-mono font-semibold text-center">{name}</p>
    </div>
  );
}
