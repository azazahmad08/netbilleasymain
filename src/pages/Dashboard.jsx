import React, { useState, useEffect } from 'react';
import {
    Users,
    Activity,
    TrendingUp,
    AlertCircle,
    Router,
    Coins,
    Receipt,
    Gift,
    MousePointer2,
    DollarSign,
    Briefcase,
    Wallet,
    Globe,
    Monitor,
    Wifi,
    WifiOff,
    Bell,
    Sun,
    User,
    Plus,
    Lock,
    Server,
    CheckCircle2,
    XCircle,
    Cpu,
    Zap
} from 'lucide-react';
import { getDashboardStats, getMikrotikStats, getActiveMikrotikUsers } from '../api';
import { motion, AnimatePresence } from 'framer-motion';

const StatCard = ({ title, value, subValue, newCount, icon, color, currency = true }) => (
    <div className={`${color} p-5 rounded-2xl text-white shadow-lg relative overflow-hidden group transition-all hover:scale-[1.02] border border-white/5`}>
        <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
                <h3 className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-2 leading-none">{title}</h3>
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-md shadow-inner">
                        {icon}
                    </div>
                    <p className="text-3xl font-black tracking-tight">{currency && '৳'}{Number(value).toLocaleString()}</p>
                </div>
            </div>
        </div>
        <div className="flex justify-between items-center bg-black/10 -mx-5 -mb-5 px-5 py-3 mt-4 text-[10px] font-black uppercase tracking-widest relative z-10 backdrop-blur-sm">
            <span className="opacity-70">{newCount}</span>
            <span className="bg-white/20 px-2.5 py-1 rounded-full border border-white/10">{subValue}</span>
        </div>
        {/* Background micro-decoration */}
        <div className="absolute -right-4 -bottom-4 opacity-10 scale-[2.5] rotate-12 group-hover:scale-[3] group-hover:rotate-0 transition-all duration-700 ease-out">
            {icon}
        </div>
    </div>
);

import { useTheme } from '../context/ThemeContext';
// ... other imports ...

import Header from '../components/Header';

const Dashboard = ({ user }) => {
    const { theme, toggleTheme } = useTheme();
    const [stats, setStats] = useState({
        totalClients: 0,
        activeClients: 0,
        totalDue: 0,
        expectedMonthly: 0,
        monthCollection: 0,
        todayCollection: 0,
        openTickets: 0
    });
    const [mtStats, setMtStats] = useState({
        totalSecrets: 0,
        activeUsers: 0,
        offlineUsers: 0,
        onlineRouters: 0,
        totalRouters: 0
    });
    const [activeUsers, setActiveUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 30000); // Auto refresh every 30s
        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const [statsRes, mtRes, activeRes] = await Promise.all([
                getDashboardStats(),
                getMikrotikStats(),
                getActiveMikrotikUsers()
            ]);

            setStats(statsRes.data);
            setMtStats(mtRes.data);
            setActiveUsers(activeRes.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const dashboardStats = [
        { title: 'Total Collection', value: stats.monthCollection, subValue: 'This Month', newCount: 'Real-time', icon: <TrendingUp size={20} />, color: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
        { title: 'Expected Collection', value: stats.expectedMonthly, subValue: 'Target', newCount: 'Active Bills', icon: <Zap size={20} />, color: 'bg-gradient-to-br from-blue-500 to-indigo-600' },
        { title: 'Total Due Amount', value: stats.totalDue, subValue: 'Pending', newCount: 'Attention', icon: <Wallet size={20} />, color: 'bg-gradient-to-br from-rose-500 to-pink-600' },
        { title: 'Today Collection', value: stats.todayCollection, subValue: 'Paid Today', newCount: 'Daily Live', icon: <Activity size={20} />, color: 'bg-gradient-to-br from-orange-500 to-amber-600' },
    ];

    if (loading && !stats.totalClients) {
        return (
            <div className="flex-1 bg-slate-50 min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-400 font-bold animate-pulse uppercase tracking-widest text-xs">Loading Live Data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 bg-[#f8fafc] dark:bg-slate-950 min-h-screen transition-colors duration-300">
            {/* Header Component */}
            <Header
                user={user}
                title="Management Dashboard"
                subTitle="Status Overview & Live Monitoring"
            />

            <div className="p-10 space-y-10 max-w-[1600px] mx-auto">
                {/* CRM Summary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {dashboardStats.map((stat, i) => (
                        <StatCard key={i} {...stat} />
                    ))}
                </div>

                {/* MikroTik Monitoring Section */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-300">
                    <div className="px-10 py-8 bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center transition-colors duration-300">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-800 text-white flex items-center justify-center shadow-xl shadow-slate-200">
                                <Cpu size={24} />
                            </div>
                            <div>
                                <h3 className="text-base font-black text-slate-800 dark:text-slate-100 uppercase tracking-wider">MikroTik Router Engine</h3>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Live Connection Analytics</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${mtStats.onlineRouters > 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                <div className={`w-2 h-2 rounded-full ${mtStats.onlineRouters > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></div>
                                {mtStats.onlineRouters} / {mtStats.totalRouters} Routers Online
                            </span>
                            {mtStats.totalRouters > 0 && mtStats.onlineRouters === 0 && (
                                <span className="px-4 py-2 bg-amber-100 text-amber-600 rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse border border-amber-200">
                                    Connection Failed: Check Credentials
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Total Secrets */}
                        <div className="bg-slate-900 p-10 rounded-[2rem] text-white shadow-2xl relative overflow-hidden group">
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 opacity-60 mb-6">
                                    <Users size={16} />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Database Secrets</p>
                                </div>
                                <div className="flex items-baseline gap-4">
                                    <h4 className="text-6xl font-black leading-none tracking-tighter">{mtStats.totalSecrets}</h4>
                                    <span className="text-sm font-bold opacity-40 uppercase tracking-widest">Registered</span>
                                </div>
                            </div>
                            <Users size={120} className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700" />
                        </div>

                        {/* Live Active */}
                        <div className="bg-emerald-500 p-10 rounded-[2rem] text-white shadow-2xl shadow-emerald-200/50 relative overflow-hidden group">
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 opacity-80 mb-6">
                                    <Wifi size={16} />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Active Sessions</p>
                                </div>
                                <div className="flex items-baseline gap-4">
                                    <h4 className="text-6xl font-black leading-none tracking-tighter">{activeUsers.length}</h4>
                                    <span className="text-sm font-bold opacity-70 uppercase tracking-widest">Connected</span>
                                </div>
                            </div>
                            <div className="absolute right-8 top-8">
                                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-ping absolute opacity-40"></div>
                                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center relative backdrop-blur-md border border-white/30">
                                    <Activity size={20} />
                                </div>
                            </div>
                            <Wifi size={120} className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-700" />
                        </div>

                        {/* Offline */}
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 p-10 rounded-[2rem] text-slate-800 dark:text-slate-100 shadow-xl relative overflow-hidden group">
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 opacity-40 mb-6">
                                    <WifiOff size={16} />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Idle / Offline</p>
                                </div>
                                <div className="flex items-baseline gap-4">
                                    <h4 className="text-6xl font-black leading-none tracking-tighter text-slate-400 dark:text-slate-500">{mtStats.totalSecrets - activeUsers.length}</h4>
                                    <span className="text-sm font-bold text-slate-300 dark:text-slate-500 uppercase tracking-widest">Disconnected</span>
                                </div>
                            </div>
                            <WifiOff size={120} className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </div>

                    {/* Active Users Table Section */}
                    <div className="px-10 pb-10">
                        <div className="bg-slate-50/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-[2rem] overflow-hidden backdrop-blur-sm transition-colors duration-300">
                            <div className="px-8 py-5 bg-white dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center transition-colors duration-300">
                                <h4 className="text-[11px] font-black text-slate-800 dark:text-slate-100 uppercase tracking-[0.2em] flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    Live Connected Users
                                </h4>
                                <div className="flex items-center gap-4">
                                    <div className="bg-emerald-50 text-emerald-600 text-[9px] font-black px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-widest">
                                        Refreshing Live
                                    </div>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50/50 dark:bg-slate-800/30">
                                        <tr>
                                            <th className="px-8 py-5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">User Identity / Login</th>
                                            <th className="px-8 py-5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Client IP Address</th>
                                            <th className="px-8 py-5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">Connection Uptime</th>
                                            <th className="px-8 py-5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Router Source</th>
                                            <th className="px-8 py-5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Service</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-slate-900">
                                        {activeUsers.length === 0 ? (
                                            <tr>
                                                <td colSpan="5" className="px-8 py-20 text-center">
                                                    <div className="flex flex-col items-center gap-3 opacity-30">
                                                        <WifiOff size={40} />
                                                        <p className="font-black uppercase tracking-widest text-xs">No Active Sessions Found</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : (
                                            activeUsers.map((user, idx) => (
                                                <tr key={user._id || idx} className="border-b border-slate-50 dark:border-slate-800 last:border-0 hover:bg-blue-50/40 dark:hover:bg-blue-900/20 transition-all group">
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-black text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                                                {user.name?.charAt(0).toUpperCase()}
                                                            </div>
                                                            <div>
                                                                <span className="text-sm font-black text-slate-700 dark:text-slate-200 block">{user.name}</span>
                                                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">PPPoE User</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="flex flex-col">
                                                            <span className="text-xs font-black text-slate-600 dark:text-slate-300 tabular-nums">{user.address || '0.0.0.0'}</span>
                                                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Remote IP</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="flex justify-center">
                                                            <span className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-[10px] font-black tracking-widest border border-slate-200 dark:border-slate-700 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-400 transition-all">
                                                                {user.uptime}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-2">
                                                            <Server size={12} className="text-slate-300" />
                                                            <span className="text-xs font-black text-slate-600 dark:text-slate-300">{user.routerName}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.15em] bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                                                            {user.service}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
