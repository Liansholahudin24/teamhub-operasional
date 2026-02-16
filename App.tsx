
import React, { useState, useEffect } from 'react';
import { TEAM_MEMBERS as INITIAL_TEAM } from './constants.ts';
import { UserRole, AttendanceRecord, BreakAssignment, ShiftSubstitution, TeamMember, TeamMapping } from './types.ts';
import Dashboard from './components/Dashboard.tsx';
import Sidebar from './components/Sidebar.tsx';
import ScheduleView from './components/ScheduleView.tsx';
import AttendanceView from './components/AttendanceView.tsx';
import AdminView from './components/AdminView.tsx';
import BreaksView from './components/BreaksView.tsx';
import SummaryView from './components/SummaryView.tsx';
import ProfileView from './components/ProfileView.tsx';
import TeamMappingView from './components/TeamMappingView.tsx';
import TeamOrganizationView from './components/TeamOrganizationView.tsx';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'breaks' | 'attendance' | 'summary' | 'profiles' | 'admin' | 'mapping' | 'organization'>('dashboard');
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [breaks, setBreaks] = useState<BreakAssignment[]>([]);
  const [substitutions, setSubstitutions] = useState<ShiftSubstitution[]>([]);
  const [mappings, setMappings] = useState<TeamMapping[]>([]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedTeam = localStorage.getItem('team_members_data');
    if (savedTeam) setTeam(JSON.parse(savedTeam));
    else setTeam(INITIAL_TEAM);

    const savedAttendance = localStorage.getItem('attendance_records');
    if (savedAttendance) setAttendance(JSON.parse(savedAttendance));
    
    const savedBreaks = localStorage.getItem('break_assignments');
    if (savedBreaks) setBreaks(JSON.parse(savedBreaks));

    const savedSubs = localStorage.getItem('shift_substitutions');
    if (savedSubs) setSubstitutions(JSON.parse(savedSubs));

    const savedMappings = localStorage.getItem('team_mappings');
    if (savedMappings) setMappings(JSON.parse(savedMappings));
    
    const savedSession = localStorage.getItem('team_session');
    if (savedSession) {
      try { setRole(JSON.parse(savedSession)); } catch (e) { localStorage.removeItem('team_session'); }
    }
  }, []);

  useEffect(() => { if (team.length > 0) localStorage.setItem('team_members_data', JSON.stringify(team)); }, [team]);
  useEffect(() => { localStorage.setItem('attendance_records', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('break_assignments', JSON.stringify(breaks)); }, [breaks]);
  useEffect(() => { localStorage.setItem('shift_substitutions', JSON.stringify(substitutions)); }, [substitutions]);
  useEffect(() => { localStorage.setItem('team_mappings', JSON.stringify(mappings)); }, [mappings]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);

    setTimeout(() => {
      const inputUser = loginForm.username.trim();
      const inputPass = loginForm.password.trim();
      const currentTeam = team.length > 0 ? team : INITIAL_TEAM;
      const member = currentTeam.find(m => m.username === inputUser && m.password === inputPass);

      if (member) {
        const userRole: UserRole = { type: member.role === 'ADMIN' ? 'ADMIN' : 'USER', memberId: member.id };
        setRole(userRole);
        localStorage.setItem('team_session', JSON.stringify(userRole));
        setActiveTab('dashboard');
        setIsLoading(false);
      } else {
        setLoginError('Kredensial tidak valid. Silakan cek Username & Password.');
        setIsLoading(false);
      }
    }, 800);
  };

  const handleLogout = () => {
    setRole(null);
    localStorage.removeItem('team_session');
    setActiveTab('dashboard');
    setLoginForm({ username: '', password: '' });
  };

  const updateTeamMember = (updatedMember: TeamMember) => {
    setTeam(prev => prev.map(m => m.id === updatedMember.id ? updatedMember : m));
  };

  const addSubstitution = (sub: ShiftSubstitution) => setSubstitutions(prev => [...prev, sub]);
  const deleteSubstitution = (id: string) => setSubstitutions(prev => prev.filter(s => s.id !== id));

  const currentUser = role?.memberId ? (team.length > 0 ? team : INITIAL_TEAM).find(m => m.id === role.memberId) : null;

  if (!role) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-14 max-w-md w-full animate-fade overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16"></div>
          
          <div className="text-center mb-10 relative z-10">
            <div className="bg-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/30">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter">TeamHub Access</h1>
            <p className="text-slate-400 mt-2 text-[10px] font-black uppercase tracking-[0.3em]">Operational Command Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
            {loginError && (
              <div className="bg-rose-50 border border-rose-100 text-rose-600 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center animate-pulse">
                {loginError}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Access</label>
              <input 
                type="text" 
                required 
                value={loginForm.username} 
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })} 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all placeholder:text-slate-300"
                placeholder="Username"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Key</label>
              <input 
                type="password" 
                required 
                value={loginForm.password} 
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all placeholder:text-slate-300"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl shadow-slate-900/20 active:scale-95 transition-all text-xs tracking-[0.3em] uppercase ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-600 hover:shadow-blue-500/30'}`}
            >
              {isLoading ? 'Authenticating...' : 'Sign In To Console'}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-50 text-center relative z-10">
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-4">Demo Credentials</p>
            <div className="flex justify-center gap-4">
               <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase">Admin</p>
                  <p className="text-[10px] font-bold text-slate-600">admin / password123</p>
               </div>
               <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase">User</p>
                  <p className="text-[10px] font-bold text-slate-600">lian_sh / password123</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={role.type} 
        onLogout={handleLogout} 
        userName={currentUser?.name || 'Administrator'} 
      />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar">
        {activeTab === 'dashboard' && <Dashboard attendance={attendance} team={team.length > 0 ? team : INITIAL_TEAM} role={role} substitutions={substitutions} mappings={mappings} />}
        {activeTab === 'schedule' && <ScheduleView team={team.length > 0 ? team : INITIAL_TEAM} substitutions={substitutions} attendance={attendance} />}
        {activeTab === 'mapping' && <TeamMappingView team={team.length > 0 ? team : INITIAL_TEAM} role={role} mappings={mappings} onUpdateMappings={setMappings} substitutions={substitutions} />}
        {activeTab === 'organization' && <TeamOrganizationView team={team.length > 0 ? team : INITIAL_TEAM} />}
        {activeTab === 'breaks' && <BreaksView team={team.length > 0 ? team : INITIAL_TEAM} role={role} breaks={breaks} onUpdateBreaks={(b) => setBreaks(b)} substitutions={substitutions} />}
        {activeTab === 'attendance' && <AttendanceView attendance={attendance} onAdd={(a) => setAttendance(prev => [...prev, a])} team={team.length > 0 ? team : INITIAL_TEAM} role={role} substitutions={substitutions} />}
        {activeTab === 'summary' && <SummaryView attendance={attendance} team={team.length > 0 ? team : INITIAL_TEAM} />}
        {activeTab === 'profiles' && <ProfileView team={team.length > 0 ? team : INITIAL_TEAM} role={role} onUpdateMember={updateTeamMember} attendance={attendance} />}
        {activeTab === 'admin' && role.type === 'ADMIN' && (
          <AdminView 
            attendance={attendance} 
            onDelete={(id) => setAttendance(prev => prev.filter(a => a.id !== id))} 
            onUpdate={(u) => setAttendance(prev => prev.map(a => a.id === u.id ? u : a))} 
            team={team.length > 0 ? team : INITIAL_TEAM} 
            substitutions={substitutions}
            onAddSub={addSubstitution}
            onDeleteSub={deleteSubstitution}
          />
        )}
      </main>
    </div>
  );
};

export default App;
