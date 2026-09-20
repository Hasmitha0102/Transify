import React, { useState } from 'react';
import { Sparkles, Users, DollarSign, Cpu, Activity, Search, ShieldAlert, CheckCircle2, Ban } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const AdminDashboardPage: React.FC = () => {
  const [searchUser, setSearchUser] = useState('');
  const { addToast } = useToast();

  const users = [
    { id: '1', name: 'Sophia Chen', email: 'sophia@techflux.io', plan: 'Enterprise', status: 'Active', words: 489200 },
    { id: '2', name: 'Marcus Vance', email: 'marcus@vancelegal.com', plan: 'Pro', status: 'Active', words: 120400 },
    { id: '3', name: 'Elena Rostova', email: 'elena@globalmed.org', plan: 'Enterprise', status: 'Active', words: 980100 },
    { id: '4', name: 'Lucas Meyer', email: 'lucas@berlinde.de', plan: 'Free', status: 'Suspended', words: 2300 }
  ];

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchUser.toLowerCase()) || u.email.toLowerCase().includes(searchUser.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            Admin Operational Console
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Platform management, user accounts, revenue metrics, and API health meters.</p>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#F2E5DC] dark:bg-[#49342B] text-[#8F573F] dark:text-[#C58D70] border border-[#E4D9CE] dark:border-[#594238] text-xs font-bold shadow-sm">
          Admin Access Granted
        </span>
      </div>

      {/* Admin KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#756B63] dark:text-[#D6C6BA]">
            <span>Total Registered Users</span>
            <Users className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          </div>
          <p className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">24,890</p>
          <p className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold">+1,420 new this week</p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#756B63] dark:text-[#D6C6BA]">
            <span>Monthly Revenue</span>
            <DollarSign className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          </div>
          <p className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">$94,350</p>
          <p className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold">+18.5% MRR growth</p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#756B63] dark:text-[#D6C6BA]">
            <span>API Calls Today</span>
            <Cpu className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
          </div>
          <p className="text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">184,920</p>
          <p className="text-[10px] text-[#756B63] dark:text-[#D6C6BA]">OpenAI & Whisper calls</p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#756B63] dark:text-[#D6C6BA]">
            <span>System Health</span>
            <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">99.99%</p>
          <p className="text-[10px] text-[#756B63] dark:text-[#D6C6BA]">Zero active incidents</p>
        </div>
      </div>

      {/* User Management Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB]">User Management Matrix</h3>
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-[#756B63] absolute left-3.5 top-2.5" />
            <input
              type="text"
              value={searchUser}
              onChange={(e) => setSearchUser(e.target.value)}
              placeholder="Search user accounts..."
              className="w-full pl-9 pr-3.5 py-2 bg-[#F5F1EA] dark:bg-[#382A24] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#756B63]/60 focus:outline-none focus:border-[#8F573F]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Plan Tier</th>
                <th className="py-3 px-4">Words Translated</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4D9CE]/60 dark:divide-[#594238]/60">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-[#F5F1EA]/60 dark:hover:bg-[#382A24]/60 text-[#2B2521] dark:text-[#F8F2EB] transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-bold text-[#2B2521] dark:text-[#F8F2EB]">{u.name}</p>
                    <p className="text-[10px] text-[#756B63] dark:text-[#D6C6BA]">{u.email}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#F5F1EA] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70] border border-[#E4D9CE] dark:border-[#594238] text-[10px] font-bold">
                      {u.plan}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono">{u.words.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                      u.status === 'Active'
                        ? 'bg-[#F2E5DC] text-[#8F573F] dark:text-[#C58D70] border border-[#E4D9CE] dark:border-[#594238]'
                        : 'bg-rose-100 text-rose-800 border border-rose-200'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      onClick={() => addToast(`User ${u.name} status updated`, 'success')}
                      className="px-3 py-1 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] hover:bg-[#E4D9CE]/60 text-[#8F573F] dark:text-[#F8F2EB] border border-[#E4D9CE] dark:border-[#594238] text-[10px] font-semibold transition-colors cursor-pointer"
                    >
                      Edit Role
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
