import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Code2, GraduationCap, Trophy, Briefcase } from 'lucide-react';

const stats = [
  { icon: Code2, label: 'Projects Built', value: '5+' },
  { icon: GraduationCap, label: 'CGPA', value: '7.0' },
  { icon: Trophy, label: 'Problems Solved', value: '1100+' },
  { icon: Briefcase, label: 'Internships', value: '2' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent pointer-events-none" />
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">About Me</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(34,211,238,0.08) 0%, rgba(14,165,233,0.04) 100%)',
                border: '1px solid rgba(34,211,238,0.15)',
              }}
            >
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-slate-500 text-xs font-mono">about.js</span>
                </div>
                <pre className="text-sm font-mono leading-relaxed">
                  <span className="text-cyan-400">const</span>
                  <span className="text-white"> priyadharshini </span>
                  <span className="text-cyan-400">= </span>
                  <span className="text-yellow-400">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">name</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-400">"Priyadharshini S"</span>
                  <span className="text-white">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">role</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-400">"Full Stack Developer"</span>
                  <span className="text-white">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">stack</span>
                  <span className="text-white">: </span>
                  <span className="text-yellow-400">['</span>
                  <span className="text-emerald-400">React</span>
                  <span className="text-yellow-400">', '</span>
                  <span className="text-emerald-400">Node</span>
                  <span className="text-yellow-400">', '</span>
                  <span className="text-emerald-400">MongoDB</span>
                  <span className="text-yellow-400">']</span>
                  <span className="text-white">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-sky-300">available</span>
                  <span className="text-white">: </span>
                  <span className="text-orange-400">true</span>
                  {'\n'}
                  <span className="text-yellow-400">{'}'}</span>
                </pre>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Crafting Digital Experiences with{' '}
              <span className="text-cyan-400">Precision & Passion</span>
            </h3>
            <p className="text-slate-400 leading-relaxed mb-5">
              I'm a final-year B.E ECE student at Sri Eshwar College of Engineering with a strong passion
              for full-stack web development. My journey through the MERN stack has equipped me with the
              skills to build robust, scalable applications.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              With 1100+ competitive programming problems solved across LeetCode, CodeChef, and HackerRank,
              I bring a problem-solving mindset to every project. I thrive on turning complex challenges
              into elegant, user-friendly solutions.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl border border-slate-700/50 bg-slate-800/30 hover:border-cyan-500/30 transition-all duration-300 group"
                >
                  <stat.icon size={20} className="text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
