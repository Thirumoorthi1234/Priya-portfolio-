import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Briefcase, CheckCircle } from 'lucide-react';

const internships = [
  {
    title: 'MERN Stack Intern',
    company: 'Better Tomorrow',
    level: 'Foundation Level',
    period: '4th Semester',
    skills: ['Express.js', 'Node.js', 'MongoDB', 'React.js', 'HTML', 'CSS', 'JavaScript'],
    description:
      'Mastered Express.js, Node.js, MongoDB, and React.js during a rigorous MERN Stack internship. Demonstrated proficiency in HTML, CSS, and JavaScript, delivering successful projects that showcased advanced technical capabilities.',
  },
  {
    title: 'Advanced MERN Stack Intern',
    company: 'Better Tomorrow',
    level: 'Advanced Level',
    period: 'Advanced Term',
    skills: ['Express.js', 'Node.js', 'MongoDB', 'React.js', 'Performance Optimization', 'Complex Architectures'],
    description:
      'Focused on in-depth concepts and advanced techniques in the MERN stack. Gained hands-on experience in building complex web applications and implementing modern development practices while optimizing performance.',
  },
];

export default function Internship() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="internship" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">Work Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Internships</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {internships.map((intern, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl border border-slate-700/50 bg-slate-800/20 hover:border-cyan-500/30 hover:bg-slate-800/40 transition-all duration-400 hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center border border-cyan-500/30"
                  style={{ background: 'linear-gradient(135deg, rgba(34,211,238,0.15), rgba(14,165,233,0.08))' }}
                >
                  <Briefcase size={20} className="text-cyan-400" />
                </div>
                <span className="text-xs px-3 py-1.5 rounded-full bg-cyan-400/10 text-cyan-400 font-medium border border-cyan-500/20">
                  {intern.level}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{intern.title}</h3>
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                <span className="text-sky-400 font-medium">{intern.company}</span>
                <span className="text-slate-600">•</span>
                <span>{intern.period}</span>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">{intern.description}</p>

              <div className="space-y-2">
                {intern.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle size={14} className="text-cyan-400 flex-shrink-0" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
