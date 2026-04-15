export function Dashboard() {
  return (
    <div className="p-8 pb-12">
      {/* Dashboard Header & Top Stats */}
      <section className="mb-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-4xl font-black italic tracking-tighter leading-none mb-2">OPERATIONS_CORE</h2>
            <p className="text-white/40 text-xs font-medium tracking-widest uppercase">Live performance metrics for Media Leads ecosystem</p>
          </div>
          <div className="flex gap-2">
            <div className="px-4 py-2 bg-surface-container-low border border-white/5 rounded-sm flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-container red-pulse"></div>
              <span className="text-[10px] font-bold text-white/80">LIVE FEED ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Bento Grid Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-surface-container-low p-6 rounded-sm border-l-2 border-primary-container group hover:bg-surface-container transition-all">
            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-4">Active Clients</p>
            <div className="flex items-end justify-between">
              <span className="text-5xl font-extrabold tracking-tighter leading-none">42</span>
              <span className="text-primary text-xs font-bold font-headline">+12%</span>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-sm border-l-2 border-white/10 hover:border-primary-container transition-all">
            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-4">Pending Content</p>
            <div className="flex items-end justify-between">
              <span className="text-5xl font-extrabold tracking-tighter leading-none">128</span>
              <span className="material-symbols-outlined text-white/20">pending_actions</span>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-sm border-l-2 border-white/10 hover:border-primary-container transition-all">
            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-4">Urgent Tasks</p>
            <div className="flex items-end justify-between">
              <span className="text-5xl font-extrabold tracking-tighter leading-none text-primary-container">08</span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-red-900 border border-background"></div>
                <div className="w-6 h-6 rounded-full bg-red-800 border border-background"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 rounded-sm border-l-2 border-white/10 hover:border-primary-container transition-all">
            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-4">Global Productivity %</p>
            <div className="flex items-end justify-between">
              <span className="text-5xl font-extrabold tracking-tighter leading-none">94.2</span>
              <span className="material-symbols-outlined text-primary">trending_up</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Global Health & Activity */}
        <div className="col-span-8 space-y-12">
          {/* Global Health Monitor */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black italic tracking-tight">GLOBAL_HEALTH_MONITOR</h3>
              <span className="text-[10px] font-bold text-white/40 border-b border-white/20 pb-1 cursor-pointer hover:text-white">VIEW_ALL_CLIENTS</span>
            </div>
            
            <div className="bg-surface-container-low overflow-hidden rounded-sm border border-white/5">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="px-6 py-4 text-[10px] font-black tracking-widest uppercase text-white/40">Client Entity</th>
                    <th className="px-6 py-4 text-[10px] font-black tracking-widest uppercase text-white/40">Campaign Phase</th>
                    <th className="px-6 py-4 text-[10px] font-black tracking-widest uppercase text-white/40">Velocity</th>
                    <th className="px-6 py-4 text-[10px] font-black tracking-widest uppercase text-white/40 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center font-bold text-[10px]">NX</div>
                        <div>
                          <p className="text-sm font-bold">Nexus Corp</p>
                          <p className="text-[10px] text-white/40">ID: 02844-ML</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-white/60">Q4 Strategy Deployment</td>
                    <td className="px-6 py-4">
                      <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="bg-white h-full w-[80%]"></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2 bg-emerald-500/10 px-2 py-1 rounded text-[10px] font-black text-emerald-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        STABLE
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center font-bold text-[10px]">VL</div>
                        <div>
                          <p className="text-sm font-bold">Velocity Labs</p>
                          <p className="text-[10px] text-white/40">ID: 01992-ML</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-white/60">Asset Production</td>
                    <td className="px-6 py-4">
                      <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="bg-white h-full w-[45%]"></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2 bg-amber-500/10 px-2 py-1 rounded text-[10px] font-black text-amber-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                        AT_RISK
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center font-bold text-[10px]">OC</div>
                        <div>
                          <p className="text-sm font-bold">Oceanic Group</p>
                          <p className="text-[10px] text-white/40">ID: 04432-ML</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-white/60">Market Expansion</td>
                    <td className="px-6 py-4">
                      <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="bg-white h-full w-[12%]"></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2 bg-primary-container/10 px-2 py-1 rounded text-[10px] font-black text-primary-container">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-container"></div>
                        CRITICAL
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Activity Feed */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black italic tracking-tight">ACTIVITY_STREAM</h3>
              <span className="text-[10px] font-bold text-white/40 border-b border-white/20 pb-1 cursor-pointer hover:text-white">LIVE_FEED</span>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-surface-container-low border border-white/5 hover:border-white/20 transition-all rounded-sm relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-container text-sm">cloud_upload</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <p className="text-sm font-bold text-white">Content Uploaded: <span className="text-primary-container">Brand_Final_v2.mp4</span></p>
                    <span className="text-[10px] text-white/30 font-medium">2m ago</span>
                  </div>
                  <p className="text-xs text-white/40">Alex Rivera uploaded 4 assets to the <span className="text-white/60">Nexus Corp</span> campaign pipeline.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-surface-container-low border border-white/5 hover:border-white/20 transition-all rounded-sm relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">verified</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <p className="text-sm font-bold text-white">Milestone Approved</p>
                    <span className="text-[10px] text-white/30 font-medium">14m ago</span>
                  </div>
                  <p className="text-xs text-white/40">Sarah Connor (Admin) approved the Q4 Content Strategy for <span className="text-white/60">Velocity Labs</span>.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Performance & Actions */}
        <div className="col-span-4 space-y-12">
          {/* Quick Actions */}
          <section>
            <h3 className="text-xl font-black italic tracking-tight mb-6">QUICK_OPS</h3>
            <div className="grid grid-cols-1 gap-2">
              <button className="flex items-center justify-between p-4 bg-primary-container text-white rounded-sm hover:scale-[1.02] active:scale-95 transition-all group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined">person_add</span>
                  <span className="text-xs font-black uppercase tracking-widest">New Client</span>
                </div>
                <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </button>
              <button className="flex items-center justify-between p-4 bg-surface-container-high text-white rounded-sm border border-white/10 hover:border-primary-container transition-all group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined">playlist_add</span>
                  <span className="text-xs font-black uppercase tracking-widest text-white/60 group-hover:text-white">Create Task</span>
                </div>
                <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </button>
              <button className="flex items-center justify-between p-4 bg-surface-container-high text-white rounded-sm border border-white/10 hover:border-primary-container transition-all group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined">post_add</span>
                  <span className="text-xs font-black uppercase tracking-widest text-white/60 group-hover:text-white">Push Content</span>
                </div>
                <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </button>
            </div>
          </section>

          {/* Team Performance Gamification */}
          <section>
            <h3 className="text-xl font-black italic tracking-tight mb-6">EDITOR_RANKINGS</h3>
            <div className="bg-surface-container-low p-6 rounded-sm border border-white/5 space-y-6">
              <div className="flex items-center gap-4 relative">
                <div className="relative">
                  <div className="w-12 h-12 rounded bg-gradient-to-tr from-primary-container to-primary p-[2px]">
                    <div className="w-full h-full rounded-sm bg-background overflow-hidden border border-background">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHI9gcTBXtug3vNQgnGY6T0QiwuEmQMAyukH0EiWIrZPGdRnBudee0c7FIl5KFaMtcbqIZqgED-CjoU8uFuPI-T553_1meZOrxFMSuMrIDEHyJWDYqPdSxKxFgjrkcoCRcTztOkvsFu3bAw0UVl610mA3xvHPapXdLhqrc5DaNJUsluIrV_lNdbDibNGIAf9cfK7y731HJKGI2QXAqXyvx7S4xNgODwelJnHBY050A4Ju3Shlm0CgDalEh8_g9LyYmwSzjznw3k4s" 
                        alt="Editor Avatar" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary-container rounded-full flex items-center justify-center border-2 border-surface-container-low">
                    <span className="text-[8px] font-black text-white">01</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold">Julian V.</p>
                    <span className="text-xs font-black text-primary">12.4k PTS</span>
                  </div>
                  <div className="flex gap-1 mt-1">
                    <div className="px-1.5 py-0.5 bg-white/5 rounded-[2px] text-[8px] font-bold text-white/40 border border-white/5 uppercase">High Velocity</div>
                    <div className="px-1.5 py-0.5 bg-white/5 rounded-[2px] text-[8px] font-bold text-white/40 border border-white/5 uppercase">Top Editor</div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                <div className="w-12 h-12 rounded-sm bg-surface-container-high overflow-hidden border border-white/10">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwVgwBqIUVxYtVMcfiVcnksqpAIsk8hN3QatxH95y35gbtzq-Pekm_FzhKWrHW9DMfBE0sAyaYBY8ceT2QB5hxVRopurByn0dLdlwevP4onQ-6MPD4tUeGRHy51-6Wr8qA4LQmx1UssD1Ol-9hnmMaCo5cRP7XD-GXwGQhVFMBr-HuM-MpJGqKZbcfY4-fcO0tz1hF14nngqv2XzjLiYKqxaszHdrS5BZOpm111OLinomL-2Q2ZPcXH9NfwtnM4x1p8jHdNAilADQ" 
                    alt="Editor Avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold">Elena R.</p>
                    <span className="text-xs font-black text-white/60">10.8k PTS</span>
                  </div>
                  <div className="flex gap-1 mt-1">
                    <div className="px-1.5 py-0.5 bg-white/5 rounded-[2px] text-[8px] font-bold text-white/40 border border-white/5 uppercase">QA Master</div>
                  </div>
                </div>
              </div>

              <button className="w-full py-2 bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/40 hover:bg-white/10 hover:text-white transition-all">
                Full Leaderboard
              </button>
            </div>
          </section>

          {/* Operational Health Banner */}
          <section className="bg-gradient-to-br from-primary-container to-primary/60 p-6 rounded-sm relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/80 mb-2">Network Health</p>
              <h4 className="text-2xl font-black text-white italic tracking-tighter mb-4">99.98% UPTIME</h4>
              <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-full"></div>
              </div>
            </div>
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl text-white/10 rotate-12 transition-transform group-hover:rotate-0">dns</span>
          </section>
        </div>
      </div>
    </div>
  );
}
