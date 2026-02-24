import React, { useState, useEffect } from 'react';
import {
    Users,
    Plus,
    DollarSign,
    History,
    TrendingUp,
    Search,
    Filter,
    ShieldCheck,
    AlertCircle,
    ArrowUpRight,
    Wallet
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getUsers, addUserBalance } from '../api';
import Header from '../components/Header';

const Reseller = () => {
    const [resellers, setResellers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isBalanceModalOpen, setIsBalanceModalOpen] = useState(false);
    const [selectedReseller, setSelectedReseller] = useState(null);
    const [addAmount, setAddAmount] = useState('');

    useEffect(() => {
        fetchResellers();
    }, []);

    const fetchResellers = async () => {
        try {
            setLoading(true);
            const res = await getUsers();
            setResellers(res.data.filter(u => u.role === 'Reseller'));
        } catch (err) {
            console.error("Error fetching resellers:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddBalance = async (e) => {
        e.preventDefault();
        try {
            await addUserBalance(selectedReseller._id, Number(addAmount));
            setIsBalanceModalOpen(false);
            setAddAmount('');
            fetchResellers();
        } catch (err) {
            console.error("Error adding balance:", err);
            alert("Failed to add balance");
        }
    };

    const filteredResellers = resellers.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.phone.includes(searchTerm)
    );

    return (
        <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 transition-colors duration-300">
            <Header title="Reseller Management" subTitle="Provision balance and manage reseller accounts" />

            <div className="p-8 space-y-8 max-w-[1400px] mx-auto">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                                <Users size={24} />
                            </div>
                            <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">+2 this week</span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">Total Resellers</h3>
                        <p className="text-3xl font-black text-slate-800 dark:text-slate-100">{resellers.length}</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600">
                                <Wallet size={24} />
                            </div>
                            <span className="text-[10px] font-black text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full">Float Balance</span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">Total Dist. Balance</h3>
                        <p className="text-3xl font-black text-slate-800 dark:text-slate-100">৳{resellers.reduce((acc, r) => acc + (r.balance || 0), 0).toLocaleString()}</p>
                    </div>
                </div>

                {/* Resellers Table */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by name or phone..."
                                className="input-glass w-full pl-12 bg-slate-50 dark:bg-slate-800 border-none"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="btn-primary flex items-center gap-2">
                            <Plus size={20} />
                            Register New Reseller
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50">
                                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                    <th className="px-8 py-5">Reseller Identity</th>
                                    <th className="px-8 py-5">Contact Info</th>
                                    <th className="px-8 py-5">Wallet Balance</th>
                                    <th className="px-8 py-5 text-center">Security Status</th>
                                    <th className="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-20 text-center text-slate-400 animate-pulse font-bold uppercase tracking-widest">Fetching Reseller Records...</td>
                                    </tr>
                                ) : filteredResellers.map((reseller) => (
                                    <tr key={reseller._id} className="hover:bg-blue-50/20 dark:hover:bg-blue-900/10 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-200 dark:shadow-none">
                                                    {reseller.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-800 dark:text-slate-100">{reseller.name}</p>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">ID: {reseller._id.slice(-6)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{reseller.phone}</p>
                                            <p className="text-[10px] text-slate-400 font-medium">Verified Account</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="inline-flex flex-col">
                                                <span className={`text-lg font-black ${reseller.balance > 10 ? 'text-emerald-500' : 'text-rose-500'}`}>৳{reseller.balance.toLocaleString()}</span>
                                                <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">Current Float</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-200 dark:border-emerald-800 inline-flex items-center gap-2">
                                                <ShieldCheck size={12} />
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button
                                                onClick={() => {
                                                    setSelectedReseller(reseller);
                                                    setIsBalanceModalOpen(true);
                                                }}
                                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-100 dark:shadow-none flex items-center gap-2 ml-auto"
                                            >
                                                <DollarSign size={14} />
                                                Add Balance
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add Balance Modal */}
            <AnimatePresence>
                {isBalanceModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
                        >
                            <div className="p-10">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">Provision Balance</h3>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">For {selectedReseller?.name}</p>
                                    </div>
                                    <button
                                        onClick={() => setIsBalanceModalOpen(false)}
                                        className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400"
                                    >
                                        &times;
                                    </button>
                                </div>

                                <form onSubmit={handleAddBalance} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Recharge Amount (TK)</label>
                                        <div className="relative">
                                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">৳</div>
                                            <input
                                                type="number"
                                                required
                                                placeholder="0.00"
                                                className="w-full pl-12 pr-6 py-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl text-2xl font-black text-slate-800 dark:text-slate-100 border-2 border-transparent focus:border-blue-600 transition-all outline-none"
                                                value={addAmount}
                                                onChange={e => setAddAmount(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-2xl border border-blue-100 dark:border-blue-800 flex items-start gap-4">
                                        <AlertCircle className="text-blue-600 shrink-0" size={20} />
                                        <p className="text-xs text-blue-800 dark:text-blue-300 font-medium">
                                            This balance will be instantly added to the reseller's wallet. Total new balance will be <span className="font-black">৳{(selectedReseller?.balance + Number(addAmount || 0)).toLocaleString()}</span>
                                        </p>
                                    </div>

                                    <button type="submit" className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-200 dark:shadow-none flex items-center justify-center gap-3">
                                        Confirm Provision
                                        <ArrowUpRight size={20} />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Reseller;
