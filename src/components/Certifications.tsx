import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { BadgeCheck } from 'lucide-react';

const certifications = [
  {
    title: 'Java Programming',
    issuer: 'Great Learning',
    color: 'from-orange-500/15 to-red-500/8',
    border: 'border-orange-500/25',
    badge: 'text-orange-400 bg-orange-400/10',
  },
  {
    title: 'Python for Beginners',
    issuer: 'Great Learning',
    color: 'from-yellow-500/15 to-amber-500/8',
    border: 'border-yellow-500/25',
    badge: 'text-yellow-400 bg-yellow-400/10',
  },
  {
    title: 'Mastering Data Structures & Algorithms using C and C++',
    issuer: 'Udemy',
    color: 'from-cyan-500/15 to-sky-500/8',
    border: 'border-cyan-500/25',
    badge: 'text-cyan-400 bg-cyan-400/10',
  },
];

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="certifications" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">Credentials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Certifications</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className={`group p-6 rounded-2xl border bg-gradient-to-br ${cert.color} ${cert.border} hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
            >
              <div className="mb-5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${cert.badge} border border-current/20 mb-4`}
                >
                  <BadgeCheck size={22} />
                </div>
                <h3 className="text-base font-semibold text-white leading-snug mb-2">{cert.title}</h3>
                <p className="text-slate-400 text-sm">{cert.issuer}</p>
              </div>
              <div className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium ${cert.badge}`}>
                <BadgeCheck size={11} />
                Certified
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
