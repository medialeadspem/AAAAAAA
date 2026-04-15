export function Pipeline() {
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Dashboard Filters */}
      <section className="px-8 py-6 flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-headline font-extrabold text-4xl text-white tracking-tighter leading-none">Content Pipeline</h2>
            <p className="text-white/40 text-sm mt-2 font-body max-w-md">Orchestrate your production flow across channels with architectural precision.</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex -space-x-3">
              <img className="w-10 h-10 rounded-full border-2 border-background object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXiavAfnd-AhJsci4p9t1yiJikf08QPn_RyZTVtBddSATIykdAu3JQq_Mv60RvquZkKZXF9nZJrwi-Qyt8DfRWnjrFVmI37UIbz6Du9yY00t3_5ksmC0v-s42Zfyse8gqgiAH8jnLvxD3-sW6SfxDjAYh3gEjPC_WMGOGuenR8QGColaWykbXSYBq42Dg0NFSBnRXA_87ACunBR4k0Ry7UvIr57UM2pppb3IMdNoW1-2wgkwbAGYSY_UqQs6BYnjFR28teik9H78k" alt="Team member" />
              <img className="w-10 h-10 rounded-full border-2 border-background object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ5YPTEADMZS1EnAKjl1gILeqNSl4ggdBkXa8D4XtGbwWptdonozMpgjaz85tjVBLewtXJxiPk3z3F0op36kBp9osWHlTmAHVakNHoxdccnolt1nNmWvtgYkHCYztyt6GxZ_dbutYdEODcwQpKHno4u0LbsQjJFxHwDepv0wu7awGEUiU2k4YMZRs3qrEnwZ49_NQFsQmmngopOm454t68FLAEH7m2lgTQpuqdgE8HjwwOhISuYOiOZutl9vQEzG1cGmj_uCMZcLo" alt="Team member" />
              <div className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-white">+12</div>
            </div>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex items-center justify-between border-t border-white/5 pt-6">
          <div className="flex gap-3">
            <button className="bg-surface-container-low border border-white/5 hover:border-white/20 px-4 py-2 rounded-lg flex items-center gap-3 transition-all">
              <span className="text-[10px] uppercase tracking-widest font-headline font-bold text-white/40">Filter by Client</span>
              <span className="material-symbols-outlined text-lg text-white/20">expand_more</span>
            </button>
            <button className="bg-surface-container-low border border-white/5 hover:border-white/20 px-4 py-2 rounded-lg flex items-center gap-3 transition-all">
              <span className="text-[10px] uppercase tracking-widest font-headline font-bold text-white/40">Filter by Editor</span>
              <span className="material-symbols-outlined text-lg text-white/20">expand_more</span>
            </button>
          </div>
          <div className="flex gap-2 p-1 bg-surface-container-lowest rounded-lg border border-white/5">
            <button className="p-1.5 bg-surface-container-high text-primary-container rounded shadow-sm">
              <span className="material-symbols-outlined text-sm">grid_view</span>
            </button>
            <button className="p-1.5 text-white/30 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-sm">view_list</span>
            </button>
          </div>
        </div>
      </section>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto px-8 pb-8 flex gap-6 scroll-smooth">
        {/* Idea Column */}
        <div className="min-w-[300px] w-1/5 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
              <h3 className="font-headline font-bold text-sm text-white/60 tracking-tight">Idea</h3>
              <span className="bg-white/5 px-1.5 py-0.5 rounded text-[10px] font-bold text-white/30">1</span>
            </div>
            <button className="material-symbols-outlined text-white/20 hover:text-white">more_horiz</button>
          </div>
          <div className="flex-1 flex flex-col gap-4 kanban-column overflow-y-auto pr-1">
            <div className="bg-surface-container border border-white/5 p-4 rounded-xl editorial-shadow group hover:border-primary-container/30 transition-all cursor-grab active:cursor-grabbing">
              <div className="flex justify-between items-start mb-3">
                <span className="material-symbols-outlined text-primary-container text-xl">play_circle</span>
                <div className="flex gap-1.5">
                  <span className="bg-primary-container text-[8px] px-1.5 py-0.5 rounded-full font-black text-white uppercase">Hot</span>
                </div>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug group-hover:text-primary transition-colors">10 Tips for High-Ticket Web Design Sales</h4>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img className="w-6 h-6 rounded-full border border-white/10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6vcbSjWi7ynZOUNttRysb3LIVKk2I44866NQO5MCbrHGa2xo2cljSA9zRXW0qcqMdWXEuzAUvaMRnl5TpuEj001s1q3HVn4o1WkxSIjw2Cp7Uz6o9R0zzfNm4_JtPf48qi_6OtyJCmmC4C_8OQDdQZ6VLmDjFtPm6dq-vAJCToMPo2JwDof62q781aCQ8mzGM7Xog4nXShGi3Vv66SY35gRCzprp3XLBLQq8V-1aVAbOn4iva3Ss8TubVuvt8McwBvWjszaeEmbA" alt="Alex M." />
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Alex M.</span>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-surface-container-high rounded text-[10px] text-white/40">
                  <span className="material-symbols-outlined text-xs">calendar_today</span>
                  Oct 12
                </div>
              </div>
            </div>
            
            <div className="h-32 border-2 border-dashed border-white/5 rounded-xl flex items-center justify-center text-white/10 hover:bg-white/5 transition-all cursor-pointer">
              <span className="material-symbols-outlined">add</span>
            </div>
          </div>
        </div>

        {/* Script Column */}
        <div className="min-w-[300px] w-1/5 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
              <h3 className="font-headline font-bold text-sm text-white/60 tracking-tight">Script</h3>
              <span className="bg-white/5 px-1.5 py-0.5 rounded text-[10px] font-bold text-white/30">1</span>
            </div>
            <button className="material-symbols-outlined text-white/20 hover:text-white">more_horiz</button>
          </div>
          <div className="flex-1 flex flex-col gap-4 kanban-column">
            <div className="bg-surface-container border border-white/5 p-4 rounded-xl editorial-shadow group hover:border-primary-container/30 transition-all cursor-grab">
              <div className="flex justify-between items-start mb-3">
                <span className="material-symbols-outlined text-white/40 text-xl">description</span>
                <div className="flex gap-1.5">
                  <span className="bg-white/5 text-[8px] px-1.5 py-0.5 rounded-full font-black text-white/40 uppercase">Medium</span>
                </div>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">The Architecture of a 7-Figure Lead Magnet</h4>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img className="w-6 h-6 rounded-full border border-white/10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANokwBF-Q7YqLUoR3Vo5dxy_qtK14FUO4MJlBZC4dViYOraTAw-nHkIESEN7Be0BtSxy-kWgsQyLs5AInZfYL9nTXKs2fs3iRIYpA_ScNi5FMOFJMqMA6DPc8QlUOK4gC86-g7CbSDjcEC44ITB2ecTL_yjdUXBkaMOEDCUHiRsHZytIQeyFwz3JiUj6_EamI_x0zRV9Eu9bRlZLTg7Obdmf900uc1d8pW7ozXKHeg3uchYEyP8qWOW2VsfLFjltwDcz5J4nYBCJg" alt="Sarah K." />
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Sarah K.</span>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-surface-container-high rounded text-[10px] text-white/40">
                  <span className="material-symbols-outlined text-xs">calendar_today</span>
                  Oct 15
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filming Column */}
        <div className="min-w-[300px] w-1/5 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
              <h3 className="font-headline font-bold text-sm text-white/60 tracking-tight">Filming</h3>
              <span className="bg-white/5 px-1.5 py-0.5 rounded text-[10px] font-bold text-white/30">1</span>
            </div>
            <button className="material-symbols-outlined text-white/20 hover:text-white">more_horiz</button>
          </div>
          <div className="flex-1 flex flex-col gap-4 kanban-column">
            <div className="bg-surface-container border border-primary-container/20 p-4 rounded-xl editorial-shadow group cursor-grab">
              <div className="mb-3 flex justify-between">
                <div className="flex gap-1">
                  <span className="material-symbols-outlined text-[#ff0000] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>videocam</span>
                  <span className="text-[8px] font-black text-white/40 self-center tracking-tighter ml-1">RECORDING LIVE</span>
                </div>
                <span className="bg-red-500/10 text-red-500 text-[8px] px-1.5 py-0.5 rounded-full font-black uppercase tracking-tighter">Urgent</span>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">Day in the Life: SaaS Founder (B-Roll)</h4>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary-container flex items-center justify-center text-[8px] font-black">JS</div>
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">James S.</span>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-red-500/10 rounded text-[10px] text-red-500">
                  <span className="material-symbols-outlined text-xs">timer</span>
                  Today
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Editing Column */}
        <div className="min-w-[300px] w-1/5 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
              <h3 className="font-headline font-bold text-sm text-white/60 tracking-tight">Editing</h3>
              <span className="bg-white/5 px-1.5 py-0.5 rounded text-[10px] font-bold text-white/30">1</span>
            </div>
            <button className="material-symbols-outlined text-white/20 hover:text-white">more_horiz</button>
          </div>
          <div className="flex-1 flex flex-col gap-4 kanban-column">
            <div className="bg-surface-container border border-white/5 p-4 rounded-xl editorial-shadow group hover:border-primary-container/30 transition-all cursor-grab">
              <div className="flex justify-between items-start mb-3">
                <span className="material-symbols-outlined text-white/40 text-xl">movie_edit</span>
                <div className="flex gap-1.5">
                  <span className="bg-white/5 text-[8px] px-1.5 py-0.5 rounded-full font-black text-white/40 uppercase">Low</span>
                </div>
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">TikTok: Why Minimalism is Overrated</h4>
              <div className="w-full bg-white/5 h-1 rounded-full mt-4 overflow-hidden">
                <div className="bg-primary-container h-full w-2/3"></div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img className="w-6 h-6 rounded-full border border-white/10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClPzWic_5UCW9WuyAeXHgB8AssWqKv3SpdtgNrj3goZxQeU0rB_Xk-CfR5KIrJMu5JYrUR9N-7jjGsvUHZfEgfF4FKqif4mwSgeWEo_YDRNkqLjvAahlgE0tDidHQp1PJtpNQg9weqZ4idVVXy1ZOaZmXS_UW9rK4Bam7ktvnU3NtWkMOtjdcHN-0yJXTtu_mT4mWNhjqepNk9DBy5yBg-UoPjZ6yDwuLMQ5hqysrcKW9zwp7hfpyk-vWav3mInXZ3H92fjC_zX_4" alt="Tom R." />
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Tom R.</span>
                </div>
                <div className="text-[10px] font-bold text-primary-container">66%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
