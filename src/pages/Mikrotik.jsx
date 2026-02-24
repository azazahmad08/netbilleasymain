import React, { useState, useEffect } from 'react';
import {
    RefreshCw,
    Plus,
    Video,
    Search,
    Settings,
    Zap,
    List,
    User,
    ArrowUpDown,
    ChevronRight,
    X,
    Server,
    Activity,
    Shield,
    Globe,
    Cpu,
    Database,
    Clock,
    CheckCircle2,
    XCircle,
    MoreHorizontal,
    Bell,
    Moon,
    ChevronDown,
    Menu,
    LogOut,
    Grid,
    Ticket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getRouters, pingRouter, getRouterHistory, createRouter } from '../api';

const Mikrotik = () => {
    const navigate = useNavigate();
    const [routers, setRouters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [pingStatus, setPingStatus] = useState({});
    const [historyModalRouter, setHistoryModalRouter] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [newRouter, setNewRouter] = useState({
        name: '',
        username: '',
        password: '',
        host: '',
        port: '8728'
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await getRouters();
            setRouters(response.data);
        } catch (error) {
            console.error('Error fetching routers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePing = async (router) => {
        setPingStatus(prev => ({ ...prev, [router._id]: 'pinging' }));
        try {
            const response = await pingRouter(router._id);
            setPingStatus(prev => ({ ...prev, [router._id]: response.data.status }));
            setTimeout(() => {
                setPingStatus(prev => {
                    const newState = { ...prev };
                    delete newState[router._id];
                    return newState;
                });
            }, 5000);
        } catch (error) {
            setPingStatus(prev => ({ ...prev, [router._id]: 'Offline' }));
        }
    };

    const handleOpenHistory = async (router) => {
        try {
            const response = await getRouterHistory(router._id);
            setHistoryModalRouter({
                ...router,
                history: response.data
            });
        } catch (error) {
            console.error('Error fetching system resource:', error);
            alert('Failed to load router history');
        }
    };

    const handleAddRouter = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            if (isEditMode) {
                await updateRouter(editingId, newRouter);
            } else {
                await createRouter(newRouter);
            }
            setIsAddModalOpen(false);
            setNewRouter({
                name: '', username: '', password: '', host: '', port: '8728'
            });
            setIsEditMode(false);
            setEditingId(null);
            fetchData();
        } catch (error) {
            console.error('Error saving router:', error);
            alert('Failed to save router. Check credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteRouter = async (id) => {
        if (!window.confirm('Are you sure you want to delete this router configuration?')) return;
        try {
            setLoading(true);
            await deleteRouter(id);
            fetchData();
        } catch (error) {
            console.error('Error deleting router:', error);
            alert('Failed to delete router');
        } finally {
            setLoading(false);
        }
    };

    const openEditModal = (router) => {
        setNewRouter({
            name: router.name,
            username: router.username,
            password: router.password,
            host: router.host,
            port: router.port || '8728'
        });
        setEditingId(router._id);
        setIsEditMode(true);
        setIsAddModalOpen(true);
    };

    const filteredRouters = routers.filter(r =>
        String(r.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(r.host || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f4f7f6]">
            {/* Top Navigation Bar */}
            <div className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40 shadow-sm">
                <div className="flex items-center gap-4">
                    <button className="p-2 hover:bg-slate-100 rounded-lg lg:hidden">
                        <Menu size={20} />
                    </button>
                    <button className="bg-purple-100/50 text-purple-600 hover:bg-purple-100 px-4 py-2 rounded-lg font-bold text-xs border border-purple-200 transition-all flex items-center gap-2">
                        <Ticket size={14} />
                        Open Support Ticket
                    </button>
                </div>
                <div className="flex items-center gap-5">
                    <div className="flex gap-2">
                        <button className="p-2.5 rounded-full hover:bg-slate-100 text-slate-500 relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                        </button>
                        <button className="p-2.5 rounded-full hover:bg-slate-100 text-slate-500">
                            <Moon size={20} />
                        </button>
                    </div>
                    <div className="flex items-center gap-2 border-l border-slate-100 pl-5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">EN</span>
                        <ChevronDown size={14} className="text-slate-400" />
                        <span className="text-sm font-bold text-slate-700 ml-2">Songeet</span>
                        <div className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                            <img src="https://ui-avatars.com/api/?name=Songeet&background=0D8ABC&color=fff" alt="User" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8">
                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
                    {/* Blue Card Header */}
                    <div className="bg-[#0088cc] px-6 py-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white flex items-center gap-3">
                            <Server size={22} className="text-blue-100" />
                            MikroTik Configuration
                        </h2>
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                <Video size={20} />
                            </button>
                            <button onClick={fetchData} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                            </button>
                            <button onClick={() => setIsAddModalOpen(true)} className="ml-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 transition-all">
                                <Plus size={18} />
                                Add Router
                            </button>
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="bg-[#1a4b8c] px-6 py-3 flex flex-wrap items-center gap-6 text-white text-xs font-bold border-b border-white/5">
                        <div className="flex items-center gap-2">
                            <Grid size={16} className="text-white/60" />
                            <span>Connected Routers:</span>
                            <span className="bg-white/20 px-2 py-0.5 rounded ml-1">{routers.length}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Activity size={16} className="text-white/60" />
                            <span>System Load: Stable</span>
                        </div>
                        <div className="ml-auto w-full md:w-64 relative mt-2 md:mt-0">
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" size={14} />
                            <input
                                type="text"
                                placeholder="Search by name or IP"
                                className="bg-white/10 border border-white/20 rounded-md w-full px-4 py-1.5 focus:outline-none placeholder:text-white/40 text-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Table Container */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-[11px] font-bold text-blue-900 border-b border-slate-100 bg-slate-50/50 uppercase tracking-wider">
                                    <th className="px-6 py-4 w-12 text-center text-slate-400">#</th>
                                    <th className="px-4 py-4">Router Name</th>
                                    <th className="px-4 py-4">API Username</th>
                                    <th className="px-4 py-4">Host / IP</th>
                                    <th className="px-4 py-4 text-center">Port</th>
                                    <th className="px-4 py-4 text-center">Connection</th>
                                    <th className="px-4 py-4 text-right pr-10">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-sm">
                                {loading && routers.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-20 text-center text-slate-400 animate-pulse font-medium">
                                            Scanning for configured routers...
                                        </td>
                                    </tr>
                                ) : filteredRouters.map((router, index) => (
                                    <tr key={router._id || index} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-6 py-4 text-center font-mono text-xs text-slate-400">{index + 1}</td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                                                    <Server size={16} />
                                                </div>
                                                <span className="font-bold text-slate-700">{router.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2 text-slate-500 font-medium">
                                                <Shield size={14} className="text-slate-300" />
                                                {router.username}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 font-mono text-xs text-blue-600 bg-blue-50/20 px-2 py-1 rounded inline-block m-2">
                                            {router.host}
                                        </td>
                                        <td className="px-4 py-4 text-center font-bold text-slate-500">{router.port || '8728'}</td>
                                        <td className="px-4 py-4 text-center">
                                            {pingStatus[router._id] === 'pinging' ? (
                                                <span className="flex items-center justify-center gap-1.5 text-[10px] font-black uppercase text-blue-500 animate-pulse">
                                                    <RefreshCw size={12} className="animate-spin" /> testing
                                                </span>
                                            ) : pingStatus[router._id] === 'Online' ? (
                                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500 text-white rounded text-[8px] font-black uppercase shadow-sm shadow-emerald-100">
                                                    <CheckCircle2 size={10} /> Online
                                                </span>
                                            ) : pingStatus[router._id] === 'Offline' ? (
                                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-rose-500 text-white rounded text-[8px] font-black uppercase shadow-sm shadow-rose-100">
                                                    <XCircle size={10} /> Offline
                                                </span>
                                            ) : (
                                                <button
                                                    onClick={() => handlePing(router)}
                                                    className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 text-slate-500 hover:bg-blue-600 hover:text-white rounded text-[8px] font-black uppercase transition-all"
                                                >
                                                    <Zap size={10} /> Check
                                                </button>
                                            )}
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => navigate(`/mikrotik/config/${router._id}`)}
                                                    className="bg-[#009688] hover:bg-[#00796B] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition-all shadow-sm"
                                                >
                                                    <Settings size={12} /> Configure
                                                </button>
                                                <button
                                                    onClick={() => openEditModal(router)}
                                                    className="p-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white transition-all"
                                                    title="Edit Connection"
                                                >
                                                    <Settings size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteRouter(router._id)}
                                                    className="p-1.5 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white transition-all"
                                                    title="Delete Router"
                                                >
                                                    <X size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleOpenHistory(router)}
                                                    className="p-1.5 rounded-lg bg-cyan-100 text-cyan-700 hover:bg-cyan-600 hover:text-white transition-all"
                                                    title="Resource Info"
                                                >
                                                    <List size={16} />
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/mikrotik/cross/${router._id}`)}
                                                    className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-800 hover:text-white transition-all"
                                                    title="User Sync"
                                                >
                                                    <User size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* History/Resources Modal */}
            <AnimatePresence>
                {historyModalRouter && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden border border-white/20"
                        >
                            <div className="bg-[#0088cc] px-8 py-6 flex justify-between items-center text-white">
                                <div className="flex items-center gap-3">
                                    <Cpu size={24} className="text-white/60" />
                                    <h3 className="text-xl font-bold">{historyModalRouter.name} Resources</h3>
                                </div>
                                <button onClick={() => setHistoryModalRouter(null)} className="text-white/60 hover:text-white bg-white/10 p-2 rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-8 space-y-4 bg-slate-50/50">
                                {[
                                    { icon: <Activity size={14} />, label: 'Version', value: historyModalRouter.history?.version },
                                    { icon: <Cpu size={14} />, label: 'CPU', value: historyModalRouter.history?.cpu },
                                    { icon: <Grid size={14} />, label: 'Cores', value: historyModalRouter.history?.cpuCount },
                                    { icon: <Clock size={14} />, label: 'Frequency', value: `${historyModalRouter.history?.cpuFreq} MHz` },
                                    { icon: <Activity size={14} />, label: 'CPU Load', value: `${historyModalRouter.history?.cpuLoad}%` },
                                    { icon: <Grid size={14} />, label: 'Arch', value: historyModalRouter.history?.arch },
                                    { icon: <Database size={14} />, label: 'Board', value: historyModalRouter.history?.board },
                                    { icon: <Globe size={14} />, label: 'Platform', value: historyModalRouter.history?.platform },
                                ].map((row, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100 shadow-sm transition-hover hover:border-blue-200">
                                        <div className="flex items-center gap-3">
                                            <div className="text-blue-500 opacity-40">{row.icon}</div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{row.label}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-700">{row.value || 'N/A'}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Add Router Modal */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-8 overflow-hidden relative"
                        >
                            <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                        {isEditMode ? <Settings size={20} /> : <Plus size={20} />}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800">{isEditMode ? 'Edit Router Configuration' : 'Add New Router'}</h3>
                                </div>
                                <button onClick={() => { setIsAddModalOpen(false); setIsEditMode(false); }} className="text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-all">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleAddRouter} className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Site Name / Identifier</label>
                                    <input
                                        type="text" required
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 transition-all outline-none text-sm font-medium"
                                        placeholder="e.g. Core Router - North"
                                        value={newRouter.name}
                                        onChange={e => setNewRouter({ ...newRouter, name: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Router Host / IP</label>
                                        <input
                                            type="text" required
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 transition-all outline-none text-sm font-mono"
                                            placeholder="192.168.88.1"
                                            value={newRouter.host}
                                            onChange={e => setNewRouter({ ...newRouter, host: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">API Port</label>
                                        <input
                                            type="text" required
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 transition-all outline-none text-sm font-mono"
                                            placeholder="8728"
                                            value={newRouter.port}
                                            onChange={e => setNewRouter({ ...newRouter, port: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">API Username</label>
                                        <input
                                            type="text" required
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 transition-all outline-none text-sm"
                                            value={newRouter.username}
                                            onChange={e => setNewRouter({ ...newRouter, username: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">API Password</label>
                                        <input
                                            type="password" required
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 transition-all outline-none text-sm"
                                            value={newRouter.password}
                                            onChange={e => setNewRouter({ ...newRouter, password: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => { setIsAddModalOpen(false); setIsEditMode(false); }}
                                        className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold text-sm transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-200 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
                                        {loading ? <RefreshCw size={16} className="animate-spin" /> : (isEditMode ? <Settings size={18} /> : <Plus size={18} />)}
                                        {isEditMode ? 'Update Connection' : 'Initialize Router'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Mikrotik;
