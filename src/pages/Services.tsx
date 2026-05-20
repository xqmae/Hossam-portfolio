import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

interface ServicesProps {
  onNavigate: (page: any) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      number: '01',
      title: 'Custom Software Development',
      description: 'Building tailor-made desktop, mobile, and enterprise software solutions.',
    },
    {
      number: '02',
      title: 'Cloud Computing & DevOps',
      description: 'Deploying, scaling, and managing cloud infrastructure.',
    },
    {
      number: '03',
      title: 'Data Engineering & Database Architecture',
      description: 'Designing robust data systems and pipelines for complex applications.',
    },
    {
      number: '04',
      title: 'API Development & Integration',
      description: 'Building secure, scalable REST and GraphQL APIs for seamless integration.',
    },
  ];

  return (
    <main className="page-transition pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold font-mono mb-4">My Services</h2>
          <p className="text-gray-400 text-lg font-mono max-w-2xl">
            Building scalable cloud infrastructure, designing robust system architectures, and delivering high-performance software solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map(({ number, title, description }, idx) => (
            <ServiceCard
              key={idx}
              number={number}
              title={title}
              description={description}
              onHireClick={() => onNavigate('contact')}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

function ServiceCard({
  number,
  title,
  description,
  onHireClick,
}: {
  number: string;
  title: string;
  description: string;
  onHireClick: () => void;
}) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div
      className="group relative p-8 border border-dark-tertiary rounded-lg hover:border-neon/50 transition-all duration-300 hover:bg-dark-tertiary/50"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="flex items-start justify-between mb-6">
        <span className="text-5xl font-bold font-mono text-neon/30 group-hover:text-neon/50">{number}</span>
        <button
          onClick={onHireClick}
          className="w-12 h-12 rounded-full border-2 border-gray-400 text-gray-400 flex items-center justify-center transition-all duration-300 hover:border-neon hover:text-neon"
        >
          <ArrowUpRight size={20} />
        </button>
      </div>

      <h3 className="text-2xl font-bold font-mono mb-4 text-white">{title}</h3>
      <p className="text-gray-400 font-mono text-sm leading-relaxed">{description}</p>
    </div>
  );
}
