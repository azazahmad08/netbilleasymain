import React, { useState } from 'react';
import {
    ArrowLeft,
    Search,
    Settings,
    MoreHorizontal,
    ChevronDown,
    ArrowUpDown,
    User,
    Shield
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const CrossCustomer = () => {
    const navigate = useNavigate();
    const [activeMainTab, setActiveMainTab] = useState('NetFee');
    const [activeSubTab, setActiveSubTab] = useState('PPPoE');
    const [searchTerm, setSearchTerm] = useState('');

    const demoUsers = [
        { id: '1002', pppoe: '12p.shuvo', status: 'active', payment: 'unpaid', package: '5 Mbps', monthly: '475', balance: '0', date: 'Feb 25 2026 03:26 PM' },
        { id: '1003', pppoe: 'as@sohag', status: 'Inactive', payment: 'paid', package: '6 Mbps', monthly: '750', balance: '750', date: 'Dec 30 2025 12:30 PM' },
        { id: '1005', pppoe: 'as@rudra', status: 'active', payment: 'paid', package: '6 Mbps', monthly: '750', balance: '4809', date: 'Feb 20 2026 12:29 PM' },
        { id: '1007', pppoe: 'A1arif', status: 'Inactive', payment: 'unpaid', package: '6 Mbps', monthly: '750', balance: '525', date: 'Jan 01 2026 12:30 PM' },
        { id: '1008', pppoe: 'as@ibnul', status: 'active', payment: 'paid', package: '2Mbps', monthly: '300', balance: '700', date: 'Mar 01 2026 12:30 PM' },
        { id: '1010', pppoe: 'some_one_124', status: 'Inactive', payment: 'unpaid', package: '5 Mbps', monthly: '475', balance: '0', date: 'Jan 07 2026 12:00 AM' },
        { id: '1012', pppoe: 'as@shohel', status: 'expired', payment: 'unpaid', package: '5 Mbps', monthly: '475', balance: '0', date: 'Oct 14 2025 10:00 PM' },
        { id: '1013', pppoe: 'as@Rana', status: 'Inactive', payment: 'unpaid', package: '5 Mbps', monthly: '475', balance: '50', date: 'Feb 01 2026 12:30 PM' },
    ];

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'active': return 'bg-blue-600 text-white';
            case 'inactive': return 'bg-slate-600 text-white';
            case 'expired': return 'bg-red-600 text-white';
            default: return 'bg-slate-400 text-white';
        }
    };

    const getPaymentColor = (status) => {
        return status === 'paid' ? 'bg-[#009688] text-white' : 'bg-[#FF9800] text-white';
    };

    return (
        <div className="p-0 min-h-screen bg-[#F0F2F5]">
            {/* Header Section */}
            <div className="bg-[#2196F3] p-4 text-white shadow-md flex justify-between items-center relative">
                <button
                    onClick={() => navigate('/mikrotik')}
                    className="bg-[#4CAF50] text-white px-3 py-1.5 rounded-md flex items-center gap-2 text-sm font-bold shadow-sm hover:bg-[#43a047] transition-all absolute left-4"
                >
                    <ArrowLeft size={16} /> Mikrotik
                </button>
                <h2 className="text-2xl font-bold w-full text-center">
                    Cross Customer
                </h2>
            </div>

            {/* Main Tabs */}
            <div className="bg-white border-b border-slate-200 px-4">
                <div className="flex gap-8">
                    <button
                        onClick={() => setActiveMainTab('NetFee')}
                        className={`py-4 text-sm font-bold border-b-2 transition-all ${activeMainTab === 'NetFee' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'}`}
                    >
                        Extra NetFee Users
                    </button>
                    <button
                        onClick={() => setActiveMainTab('Mikrotik')}
                        className={`py-4 text-sm font-bold border-b-2 transition-all ${activeMainTab === 'Mikrotik' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'}`}
                    >
                        Extra Mikrotik Users
                    </button>
                </div>
            </div>

            {/* Sub Tabs */}
            <div className="bg-white border-b border-slate-200 px-4">
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveSubTab('PPPoE')}
                        className={`px-6 py-3 text-sm font-bold relative transition-all ${activeSubTab === 'PPPoE' ? 'text-blue-600' : 'text-slate-400'}`}
                    >
                        PPPoE
                        {activeSubTab === 'PPPoE' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
                    </button>
                    <button
                        onClick={() => setActiveSubTab('Static')}
                        className={`px-6 py-3 text-sm font-bold relative transition-all ${activeSubTab === 'Static' ? 'text-blue-600' : 'text-slate-400'}`}
                    >
                        Static
                        {activeSubTab === 'Static' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
                    </button>
                </div>
            </div>

            <div className="p-6 space-y-4">
                {/* Stats & Search */}
                <div className="bg-[#2196F3] rounded-md p-2 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
                    <div className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-md border border-white/20">
                        <div className="p-1 rounded bg-white/20">
                            <SettingsIcon size={14} className="text-white" />
                        </div>
                        <span className="text-white text-sm font-bold">Total Data:</span>
                        <span className="text-white text-sm font-bold bg-white/20 px-3 py-0.5 rounded-full">145</span>
                    </div>
                    <div className="relative w-full md:w-64">
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-white/10 border border-white/20 rounded-md py-1.5 pl-4 pr-10 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60" size={16} />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-md shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#F8FAFC]">
                                <tr className="text-slate-500 text-xs font-bold border-b border-slate-100">
                                    <th className="px-6 py-4 w-4"><input type="checkbox" className="rounded bg-slate-100" /></th>
                                    <th className="px-6 py-4">ID <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">PPPoE <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Status <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4 text-center">Payment Status <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Package <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">mountly <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Balance <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Date <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {demoUsers.map((user, index) => (
                                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4"><input type="checkbox" className="rounded" /></td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-600">{index + 1}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-700">{user.pppoe}</td>
                                        <td className="px-6 py-4">
                                            <span className={`${getStatusColor(user.status)} px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`${getPaymentColor(user.payment)} px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider`}>
                                                {user.payment}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.package}</td>
                                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.monthly}</td>
                                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.balance}</td>
                                        <td className="px-6 py-4 text-xs text-slate-500">{user.date}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-blue-500 hover:text-blue-700 font-bold px-2">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Internal Icons
const SettingsIcon = ({ size, className }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const ArrowUpDownIcon = ({ size, className }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21 16-4 4-4-4"></path>
        <path d="M17 20V4"></path>
        <path d="m3 8 4-4 4 4"></path>
        <path d="M7 4v16"></path>
    </svg>
);

export default CrossCustomer;
