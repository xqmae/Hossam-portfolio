import { Download, Github, Linkedin, Mail } from 'lucide-react';
import AnimatedCircle from '../components/AnimatedCircle';
import Counter from '../components/Counter';

interface HomeProps {
  onNavigate?: (page: string) => void; 
}

export default function Home({ onNavigate }: HomeProps) {
  if (onNavigate) { /* can be used for internal routing later */ }

  return (
    <main className="page-transition pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-120px)]">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-neon font-mono text-sm">Software Engineering</p>
              <h1 className="text-5xl lg:text-6xl font-bold font-mono leading-tight">
                Hello I'm
                <br />
                <span className="text-neon">Hossam Elessawi</span>
              </h1>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed max-w-lg font-mono">
              I excel at crafting elegant digital experiences and I am proficient in various programming languages and technologies.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* هنا تم تعديل زرار التحميل ليعمل بشكل صحيح مع ملف الـ PDF */}
              <a 
                href="/Hossam_Elessawi_CV1.pdf" 
                download="Hossam_Elessawi_CV1.pdf" 
                className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center no-underline"
              >
                <Download size={18} />
                DOWNLOAD CV
              </a>

              <div className="flex gap-3 sm:gap-4">
                {[
                  { icon: Github, label: 'GitHub', url: 'https://github.com/xqmae' },
                  { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/hossamelessawi' },
                  { icon: Mail, label: 'Email', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=hossamelessawi77@gmail.com' },
                ].map(({ icon: Icon, label, url }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-neon text-neon hover:bg-neon hover:text-black transition-all duration-300 flex items-center justify-center"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8">
              {[
                { number: 4, label: 'Years of experience' },
                { number: 10, label: 'Projects completed' },
                { number: 8, label: 'Technologies mastered' },
                { number: 20, label: 'Code commits' },
              ].map(({ number, label }, idx) => (
                <Counter key={idx} target={number} label={label} />
              ))}
            </div>
          </div>

          {/* Right Column - Animated Circle */}
          <div className="flex justify-center">
            <AnimatedCircle imageSrc="/image.png" />
          </div>
        </div>
      </div>
    </main>
  );
}