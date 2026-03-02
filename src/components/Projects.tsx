import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { ExternalLink, Github, Mic, ShoppingBag } from 'lucide-react';

const projects = [
  {
    title: 'Speech-Text Reader',
    description:
      'A web application that converts text into speech, providing a valuable tool for individuals with speech impairments. Features multiple voice options for a personalized and adaptable experience.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Speech API'],
    icon: Mic,
    gradient: 'from-cyan-500/15 to-sky-500/8',
    border: 'border-cyan-500/25',
    iconBg: 'from-cyan-500/20 to-cyan-600/10',
    features: [
      'Multiple voice selection options',
      'Intuitive, accessible interface',
      'Real-time text-to-speech conversion',
      'Adjustable speech settings',
    ],
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'Swiggy Clone',
    description:
      'A feature-rich food ordering interface built with React.js, mimicking Swiggy\'s design and user experience. Integrates live API data for real-time restaurant and menu information.',
    tags: ['React.js', 'JavaScript', 'REST API', 'CSS'],
    icon: ShoppingBag,
    gradient: 'from-orange-500/15 to-amber-500/8',
    border: 'border-orange-500/25',
    iconBg: 'from-orange-500/20 to-orange-600/10',
    features: [
      'Live Swiggy API integration',
      'Real-time restaurant listings',
      'Menu browsing & filtering',
      'Responsive UI design',
    ],
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900/30">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">My Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Projects</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`group rounded-2xl border bg-gradient-to-br ${project.gradient} ${project.border} overflow-hidden hover:-translate-y-3 transition-all duration-400`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/40 to-transparent" />
                <div
                  className={`absolute top-4 left-4 w-11 h-11 rounded-xl bg-gradient-to-br ${project.iconBg} border border-white/10 flex items-center justify-center backdrop-blur-sm`}
                >
                  <project.icon size={20} className="text-white" />
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="space-y-2 mb-6">
                  {project.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-slate-300 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-slate-700/60 text-slate-300 border border-slate-600/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-600 text-slate-300 text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300"
                  >
                    <Github size={14} />
                    Code
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#0a0f1e] transition-all duration-300 hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #22d3ee, #0ea5e9)' }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
