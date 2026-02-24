import React from 'react';
import {
    Receipt,
    Download,
    Search,
    Plus,
    CheckCircle2,
    Clock,
    AlertTriangle,
    Send,
    Calendar
} from 'lucide-react';
import { motion } from 'framer-motion';

const Billing = () => {
    const invoices = [
        { id: 'INV-4521', client: 'Rahat Khan', amount: '1200 ৳', date: '01 Feb 2024', status: 'Paid', method: 'bKash' },
        { id: 'INV-4522', client: 'Anisur Rahman', amount: '2000 ৳', date: '01 Feb 2024', status: 'Pending', method: '-' },
        { id: 'INV-4523', client: 'Sabbir Ahmed', status: 'Overdue', amount: '500 ৳', date: '15 Jan 2024', method: '-' },
        { id: 'INV-4524', client: 'Farhan Kabir', amount: '1500 ৳', date: '01 Feb 2024', status: 'Paid', method: 'Cash' },
    ];

    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-outfit font-bold text-white mb-2">Billing & Invoices</h2>
                    <p className="text-slate-400">Track collections, generate bills, and manage unpaid accounts.</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 transition-all font-medium">
                        <Send size={18} />
                        Send Bill (SMS)
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <Plus size={20} />
                        Generate Monthly Bills
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-l-4 border-l-emerald-500">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Total Collected (This Month)</p>
                    <div className="flex justify-between items-end">
                        <h3 className="text-2xl font-bold text-white tracking-tight">185,400 ৳</h3>
                        <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md font-bold">+15%</span>
                    </div>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-rose-500">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Pending Dues</p>
                    <div className="flex justify-between items-end">
                        <h3 className="text-2xl font-bold text-white tracking-tight">42,500 ৳</h3>
                        <span className="text-xs text-rose-400 bg-rose-400/10 px-2 py-1 rounded-md font-bold">24 Clients</span>
                    </div>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-primary">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Target Revenue</p>
                    <div className="flex justify-between items-end">
                        <h3 className="text-2xl font-bold text-white tracking-tight">250,000 ৳</h3>
                        <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-md font-bold">74% Reached</span>
                    </div>
                </div>
            </div>

            <div className="glass-card">
                <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input type="text" placeholder="Filter by invoice ID..." className="input-glass w-full pl-10 py-2 text-sm" />
                        </div>
                        <button className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all">
                            <Calendar size={18} />
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 text-slate-400 text-[10px] uppercase font-bold tracking-widest">
                                <th className="px-6 py-4">Invoice ID</th>
                                <th className="px-6 py-4">Client</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Method</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="group hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-5 font-mono text-sm text-primary font-bold">{inv.id}</td>
                                    <td className="px-6 py-5 text-sm font-semibold text-white">{inv.client}</td>
                                    <td className="px-6 py-5 text-sm font-bold text-white">{inv.amount}</td>
                                    <td className="px-6 py-5 text-xs text-slate-400">{inv.date}</td>
                                    <td className="px-6 py-5">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter ${inv.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                                                inv.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                                                    'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                                            }`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-xs text-slate-500">{inv.method}</td>
                                    <td className="px-6 py-5 text-right">
                                        <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-primary hover:border-primary/30 transition-all">
                                            <Download size={16} />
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

export default Billing;
