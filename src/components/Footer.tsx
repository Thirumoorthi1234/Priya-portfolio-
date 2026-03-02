import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-xl font-bold mb-1">
              <span className="text-cyan-400">P</span>
              <span className="text-white">riyadharshini</span>
              <span className="text-cyan-400"> S</span>
              <span className="text-cyan-400">.</span>
            </div>
            <p className="text-slate-500 text-sm">Full Stack Developer & Problem Solver</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:priyasundarrajan26@gmail.com"
              className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 text-center">
          <p className="text-slate-600 text-sm flex items-center justify-center gap-1.5">
            Crafted with <Heart size={13} className="text-red-500 fill-red-500" /> by Priyadharshini S &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
