import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { GraduationCap, Award } from 'lucide-react';

const education = [
  {
    degree: 'B.E (Electronics & Communication Engineering)',
    institution: 'Sri Eshwar College of Engineering',
    score: 'CGPA: 70%',
    period: '2021 – 2025',
    icon: GraduationCap,
    highlight: true,
  },
  {
    degree: 'Higher Secondary Education (HSE)',
    institution: 'Mariammal Girls Higher Secondary School',
    score: '76.83%',
    period: '2019 – 2021',
    icon: Award,
    highlight: false,
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Mariammal Girls Higher Secondary School',
    score: '71.4%',
    period: '2018 – 2019',
    icon: Award,
    highlight: false,
  },
];

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="education" className="py-24 px-6 bg-slate-900/30">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">Academic Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Education</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <div
                key={i}
                className={`relative pl-20 transition-all duration-500`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div
                  className={`absolute left-4 top-6 w-9 h-9 rounded-full flex items-center justify-center border-2 ${
                    edu.highlight
                      ? 'border-cyan-400 bg-cyan-400/20'
                      : 'border-slate-600 bg-slate-800'
                  }`}
                >
                  <edu.icon size={16} className={edu.highlight ? 'text-cyan-400' : 'text-slate-400'} />
                </div>

                <div
                  className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                    edu.highlight
                      ? 'border-cyan-500/30 bg-gradient-to-br from-cyan-500/8 to-sky-500/4'
                      : 'border-slate-700/50 bg-slate-800/30 hover:border-slate-600'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        edu.highlight
                          ? 'bg-cyan-400/15 text-cyan-400'
                          : 'bg-slate-700 text-slate-400'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mb-3">{edu.institution}</p>
                  <div
                    className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full ${
                      edu.highlight
                        ? 'text-cyan-400 bg-cyan-400/10'
                        : 'text-emerald-400 bg-emerald-400/10'
                    }`}
                  >
                    <Award size={12} />
                    {edu.score}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
