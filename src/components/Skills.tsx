import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Code2, Globe, Database, Cpu, Wrench } from 'lucide-react';

const skillGroups = [
  {
    category: 'Languages',
    icon: Code2,
    skills: ['Java', 'Python'],
    color: 'text-blue-400',
    bg: 'from-blue-500/15 to-blue-600/8',
    border: 'border-blue-500/25',
  },
  {
    category: 'Web Technologies',
    icon: Globe,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    color: 'text-cyan-400',
    bg: 'from-cyan-500/15 to-sky-500/8',
    border: 'border-cyan-500/25',
  },
  {
    category: 'Backend & Database',
    icon: Database,
    skills: ['Node.js', 'Express.js', 'MongoDB', 'SQL'],
    color: 'text-emerald-400',
    bg: 'from-emerald-500/15 to-teal-500/8',
    border: 'border-emerald-500/25',
  },
  {
    category: 'Core Concepts',
    icon: Cpu,
    skills: ['OOP Principles', 'Data Structures', 'Algorithms', 'Problem Solving'],
    color: 'text-amber-400',
    bg: 'from-amber-500/15 to-yellow-500/8',
    border: 'border-amber-500/25',
  },
  {
    category: 'Tools',
    icon: Wrench,
    skills: ['VSCode', 'Eclipse', 'GitHub', 'Git'],
    color: 'text-slate-300',
    bg: 'from-slate-500/15 to-slate-600/8',
    border: 'border-slate-500/25',
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="skills" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">Technical Arsenal</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Skills</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className={`group p-6 rounded-2xl border bg-gradient-to-br ${group.bg} ${group.border} hover:-translate-y-2 transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${group.color} bg-current/10 border border-current/20`}>
                  <group.icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-white">{group.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${group.color} bg-current/8 border-current/20`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
