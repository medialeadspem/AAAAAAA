import { Link } from 'react-router-dom';

export function Topbar() {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-[#131313]/60 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-8 z-50">
      <div className="flex items-center gap-8">
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-white/40 text-sm">search</span>
          <input 
            type="text" 
            placeholder="Search Global Pipeline..." 
            className="bg-surface-container-lowest border-none text-xs w-64 pl-10 py-1.5 focus:ring-1 focus:ring-primary-container rounded text-white placeholder-white/20 font-body"
          />
        </div>
        
        <nav className="flex gap-6">
          <Link to="/" className="text-[#E31B23] border-b-2 border-[#E31B23] pb-1 font-headline font-semibold uppercase text-[10px] tracking-widest">
            Global Health
          </Link>
          <Link to="/productivity" className="text-white/40 hover:text-white transition-colors font-headline font-semibold uppercase text-[10px] tracking-widest">
            Productivity
          </Link>
          <Link to="/pipeline" className="text-white/40 hover:text-white transition-colors font-headline font-semibold uppercase text-[10px] tracking-widest">
            Pipeline
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-surface-container-highest px-4 py-2 rounded text-[10px] font-bold text-white flex items-center gap-2 border border-white/10 hover:bg-surface-variant transition-colors active:scale-95">
          <span className="material-symbols-outlined text-sm">add_task</span>
          Create Task
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <span className="material-symbols-outlined text-white/60 cursor-pointer hover:text-white transition-colors">notifications</span>
          <div className="w-8 h-8 rounded bg-surface-container-high overflow-hidden border border-white/15">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiD0iEf-pEy1jrti9v6mydefBr4nEEKnAxdmCv_fCth9h-8DqySnGlZyf3peUEc84Rl55lM4mOUNuekETWlvh9Kbc0s9jhYi-SOe4vQAYdhH2IYLIdkDS6De0oPJBbWZthyQT9IuZOaVmfOHAiuTsr7a5_cqBiHA4NnsSj3DnUDkVvU35NO4uBFBOFqWyUF-Fnw3jbxOOS40S1lRUTeJbVEDGOUeuyL3IyBk6-BV6ab3Cp5WAyf-Ue0WrYb0vXvMpMhUwoum3mY1A" 
              alt="User Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
