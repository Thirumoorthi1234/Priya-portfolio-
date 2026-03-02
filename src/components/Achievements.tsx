import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Trophy, Star, Zap, Target } from 'lucide-react';

const achievements = [
  {
    platform: 'LeetCode',
    details: ['Solved 100+ problems', 'Rank: 1,155,944'],
    icon: Target,
    color: 'text-orange-400',
    bg: 'from-orange-500/15 to-red-500/8',
    border: 'border-orange-500/25',
    link: 'https://leetcode.com',
  },
  {
    platform: 'CodeChef',
    details: ['Solved 70+ problems', 'Rating: 902', '1 Star'],
    icon: Star,
    color: 'text-yellow-400',
    bg: 'from-yellow-500/15 to-amber-500/8',
    border: 'border-yellow-500/25',
    link: 'https://codechef.com',
  },
  {
    platform: 'HackerRank',
    details: ['Hackos: 6785', 'C – Silver Badge'],
    icon: Trophy,
    color: 'text-emerald-400',
    bg: 'from-emerald-500/15 to-teal-500/8',
    border: 'border-emerald-500/25',
    link: 'https://hackerrank.com',
  },
  {
    platform: 'SkillRack',
    details: ['Solved 940+ problems', '490+ Bronzes', '4 Certificates', 'Rank: 1643'],
    icon: Zap,
    color: 'text-cyan-400',
    bg: 'from-cyan-500/15 to-sky-500/8',
    border: 'border-cyan-500/25',
    link: '#',
  },
];

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="achievements" className="py-24 px-6 bg-slate-900/30">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">Competitive Programming</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Achievements</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach, i) => (
            <a
              key={i}
              href={ach.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group p-6 rounded-2xl border bg-gradient-to-br ${ach.bg} ${ach.border} hover:-translate-y-3 transition-all duration-300 block`}
            >
              <div
                className={`w-13 h-13 w-12 h-12 rounded-xl flex items-center justify-center ${ach.color} bg-current/10 border border-current/20 mb-5 group-hover:scale-110 transition-transform`}
              >
                <ach.icon size={22} />
              </div>

              <h3 className={`text-lg font-bold mb-4 ${ach.color}`}>{ach.platform}</h3>

              <ul className="space-y-2">
                {ach.details.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-slate-300 text-sm">
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current ${ach.color}`} />
                    {d}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/8 to-sky-500/4 text-center">
          <p className="text-2xl font-bold text-white mb-1">1,100+ Problems Solved</p>
          <p className="text-slate-400 text-sm">Across LeetCode, CodeChef, HackerRank & SkillRack</p>
        </div>
      </div>
    </section>
  );
}
