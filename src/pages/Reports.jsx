import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getInvoices } from '../api';
import {
    TrendingUp,
    Wallet,
    FileText,
    History,
    Calendar,
    Search,
    Download,
    Filter,
    ArrowUpRight,
    ArrowDownLeft,
    CreditCard,
    DollarSign,
    Printer,
    RefreshCw,
    ArrowLeft,
    Settings,
    MoreVertical
} from 'lucide-react';

const Reports = () => {
    const { type } = useParams();
    const section = type ? type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ') : 'Overview';

    const [dateRange, setDateRange] = useState({ start: '', end: '' });
    const [collectionData, setCollectionData] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch Collection Data
    React.useEffect(() => {
        if (type === 'collection') {
            const fetchData = async () => {
                setLoading(true);
                try {
                    const res = await getInvoices();
                    const formattedData = res.data.map(inv => ({
                        id: inv._id, // Format ID if needed
                        type: inv.clientType || 'PPPoE',
                        name: inv.clientName || 'Unknown',
                        username: inv.clientUsername || 'N/A',
                        package: inv.clientPackage || 'N/A',
                        bill: inv.amount,
                        due: inv.clientDue,
                        billType: inv.type || 'Bill',
                        medium: inv.medium || 'Cash',
                        collectionType: inv.billingType || 'Monthly',
                        collectedBy: 'Admin', // Placeholder as API doesn't return this yet
                        commissionAdmin: 0, // Placeholder
                        commissionOwn: 0, // Placeholder
                        note: inv.months ? inv.months.join(', ') : '',
                        date: new Date(inv.createdAt).toLocaleString()
                    }));
                    setCollectionData(formattedData);
                } catch (err) {
                    console.error("Failed to fetch collection data:", err);
                } finally {
                    setLoading(false);
                }
            };
            fetchData();
        }
    }, [type]);

    // Updated Data Generator for Collection Report
    const generateCollectionData = () => {
        return Array.from({ length: 10 }).map((_, i) => ({
            id: 4409 + i,
            type: 'PPPoE',
            name: ['Md Saddam', 'Rahim Uddin', 'Karim Mia', 'Sokina Begum'][i % 4],
            username: `${3000 + i}`,
            package: '10MB',
            bill: 18 + i * 5,
            due: 0,
            billType: 'bill',
            medium: 'cash',
            collectionType: 'daily',
            collectedBy: 'Md Arham',
            commissionAdmin: 7 + i,
            commissionOwn: 11 + i,
            note: 'February',
            date: '2026/02/01 03:46 PM'
        }));
    };

    const generateDepositData = () => {
        return Array.from({ length: 5 }).map((_, i) => ({
            id: `DEP-${2000 + i}`,
            date: '2026-02-16',
            account: 'Main Bank Account',
            amount: Math.floor(Math.random() * 10000) + 5000,
            reference: `Ref-${Math.floor(Math.random() * 100)}`,
            status: 'Completed'
        }));
    };

    const generateRechargeHistory = () => {
        return Array.from({ length: 15 }).map((_, i) => ({
            id: `RCH-${3000 + i}`,
            date: '2026-02-14',
            customer: `User ${i + 1}`,
            package: '10Mbps',
            amount: 800,
            validity: '30 Days',
            status: 'Success'
        }));
    };

    const renderContent = () => {
        switch (type) {
            case 'collection':
                return <CollectionReport data={collectionData.length > 0 ? collectionData : []} loading={loading} />;
            case 'deposit':
                return <DepositReport data={generateDepositData()} />;
            case 'summary':
                return <SummaryReport />;
            case 'recharge-history':
                return <RechargeHistory data={generateRechargeHistory()} />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-96 text-slate-400">
                        <FileText size={48} className="mb-4 opacity-50" />
                        <h2 className="text-xl font-bold">Select a Report Category</h2>
                    </div>
                );
        }
    };

    const [searchTerm, setSearchTerm] = useState('');

    // Filtered Data based on Search
    const filteredCollectionData = collectionData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toString().includes(searchTerm) ||
        item.package.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate Summary Stats
    const totalData = filteredCollectionData.length;
    const totalCollection = filteredCollectionData.reduce((acc, item) => acc + (Number(item.bill) || 0), 0);
    // Assuming placeholder logic for Admin/Own commission if not real
    // For now using the data values. If they are 0 from API, they will show 0.
    const totalAdmin = filteredCollectionData.reduce((acc, item) => acc + (Number(item.commissionAdmin) || 0), 0);
    const totalOwn = filteredCollectionData.reduce((acc, item) => acc + (Number(item.commissionOwn) || 0), 0);

    // ... (rest of the file)

    // Inside render
    if (type === 'collection') {
        return (
            <div className="min-h-screen bg-[#f4f7f6] dark:bg-slate-950 p-4 transition-colors duration-300">
                {/* Custom Header for Collection Report */}
                <div className="bg-[#2c8ef8] rounded-t-lg p-4 flex justify-between items-center text-white shadow-md">
                    <h1 className="text-xl font-bold">Bill Report</h1>
                    <div className="flex items-center gap-2">
                        <button className="p-2 bg-white/20 rounded hover:bg-white/30 transition-colors"><Printer size={18} /></button>
                        <button className="p-2 bg-white/20 rounded hover:bg-white/30 transition-colors"><RefreshCw size={18} /></button>
                        <button className="p-2 bg-white/20 rounded hover:bg-white/30 transition-colors"><ArrowLeft size={18} /></button>
                    </div>
                </div>

                {/* Summary Bar */}
                <div className="bg-[#1a73e8] p-4 flex flex-col md:flex-row justify-between items-center text-white shadow-inner gap-4">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                            <Settings size={14} className="animate-spin-slow" />
                            <span>Total Data: <span className="text-yellow-300 ml-1">{totalData}</span></span>
                        </div>
                        <span>Collection : <span className="text-yellow-300 ml-1">৳{totalCollection}</span></span>
                        <span>Admin : <span className="text-yellow-300 ml-1">৳{totalAdmin}</span></span>
                        <span>Own : <span className="text-yellow-300 ml-1">৳{totalOwn}</span></span>
                    </div>
                    <div className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-4 pr-10 py-1.5 bg-white/20 border border-white/30 rounded text-sm text-white placeholder:text-white/60 focus:outline-none focus:bg-white/30 transition-all"
                        />
                        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60" />
                    </div>
                </div>

                {/* Content Area */}
                <div className="bg-white dark:bg-slate-900 shadow-xl border-x border-b border-slate-200 dark:border-slate-800 p-0 min-h-[500px] transition-colors duration-300">
                    <CollectionReport data={filteredCollectionData} loading={loading} />
                </div>

                <div className="mt-8 text-center text-slate-400 text-xs text-medium">
                    © Shunno IT - 2026
                </div>
            </div>
        );
    }

    // Default Layout for other reports
    return (
        <div className="min-h-screen bg-[#f4f7f6] dark:bg-slate-950 p-8 transition-colors duration-300">
            {/* Header */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 mb-8 flex justify-between items-center transition-colors duration-300">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                            {type === 'deposit' && <Wallet size={24} />}
                            {type === 'summary' && <FileText size={24} />}
                            {type === 'recharge-history' && <History size={24} />}
                            {!type && <FileText size={24} />}
                        </div>
                        {section} Report
                    </h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 ml-14">Financial & Operational Analytics</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 shadow-sm">
                        <Calendar size={14} className="text-slate-400" />
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Feb 01 - Feb 28, 2026</span>
                    </div>
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-xs transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
                        <Download size={14} /> Export CSV
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-300">
                {/* Toolbar */}
                {type !== 'summary' && (
                    <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
                        <div className="relative flex-1 max-w-xs">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search records..."
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                            <Filter size={14} /> Filter
                        </button>
                    </div>
                )}

                <div className="p-0">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

// Sub-components
const CollectionReport = ({ data, loading }) => {
    if (loading) return <div className="p-8 text-center text-slate-400">Loading collection data...</div>;

    return (
        <div className="overflow-x-auto min-h-[500px]">
            <table className="w-full text-left border-collapse">
                <thead className="bg-[#f8f9fa] dark:bg-slate-800">
                    <tr className="text-[11px] font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                        <th className="px-6 py-4 flex items-center gap-1 cursor-pointer">ID <ArrowDownLeft size={10} /></th>
                        <th className="px-6 py-4 cursor-pointer">Name & PP/IP/Hp <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 cursor-pointer">Package & Bill <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 cursor-pointer">Due <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 text-center cursor-pointer">Bill Type <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 text-center cursor-pointer">Medium & Type <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 cursor-pointer">Collected <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 cursor-pointer">Commission <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 cursor-pointer">Note <ArrowDownLeft size={10} className="inline ml-1" /></th>
                        <th className="px-6 py-4 text-right cursor-pointer">Date <ArrowDownLeft size={10} className="inline ml-1" /></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan="10" className="px-6 py-8 text-center text-slate-400 text-xs">No collection records found.</td>
                        </tr>
                    ) : (
                        data.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-xs text-slate-600 dark:text-slate-300">
                                <td className="px-6 py-4 align-top">
                                    <div className="font-bold text-slate-500 mb-1" title={row.id}>#{row.id.toString().slice(-4)}</div>
                                    <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">{row.type}</span>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="font-medium text-slate-800 dark:text-slate-200 mb-1">{row.name}</div>
                                    <div className="text-[11px] text-slate-400">{row.username}</div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="mb-1">{row.package}</div>
                                    <div className="font-bold text-emerald-600">৳{row.bill}</div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="text-slate-500">৳{row.due}</div>
                                </td>
                                <td className="px-6 py-4 align-top text-center text-amber-600 uppercase font-bold text-[10px]">
                                    {row.billType}
                                </td>
                                <td className="px-6 py-4 align-top text-center">
                                    <div className="font-bold text-slate-600 dark:text-slate-300 uppercase mb-1 text-[10px]">{row.medium}</div>
                                    <span className="bg-cyan-100 text-cyan-700 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase border border-cyan-200">{row.collectionType}</span>
                                </td>
                                <td className="px-6 py-4 align-top text-slate-500">
                                    {row.collectedBy}
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="text-[11px] text-slate-500 mb-1">Admin <span className="font-bold text-slate-700 dark:text-slate-300">৳{row.commissionAdmin}</span></div>
                                    <div className="text-[11px] text-slate-500">Own <span className="font-bold text-slate-700 dark:text-slate-300">৳{row.commissionOwn}</span></div>
                                </td>
                                <td className="px-6 py-4 align-top text-slate-500 max-w-[150px] truncate" title={row.note}>
                                    {row.note}
                                </td>
                                <td className="px-6 py-4 align-top text-right text-slate-500 w-32 text-[10px]">
                                    <div className="whitespace-pre-line leading-relaxed">{row.date.replace(',', '\n')}</div>
                                </td>
                            </tr>
                        )))}
                </tbody>
            </table>
        </div>
    );
};

const DepositReport = ({ data }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 dark:bg-slate-800/30 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 dark:border-slate-800">
                <tr>
                    <th className="px-6 py-4">Deposit ID</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Account</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Reference</th>
                    <th className="px-6 py-4 text-center">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {data.map((row, i) => (
                    <tr key={i} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors text-xs font-bold text-slate-700 dark:text-slate-300">
                        <td className="px-6 py-4 text-blue-600">{row.id}</td>
                        <td className="px-6 py-4">{row.date}</td>
                        <td className="px-6 py-4">{row.account}</td>
                        <td className="px-6 py-4 text-emerald-600">৳{row.amount.toLocaleString()}</td>
                        <td className="px-6 py-4">{row.reference}</td>
                        <td className="px-6 py-4 text-center">
                            <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full text-[9px] uppercase border border-emerald-100 dark:border-emerald-800">{row.status}</span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const RechargeHistory = ({ data }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 dark:bg-slate-800/30 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-100 dark:border-slate-800">
                <tr>
                    <th className="px-6 py-4">Ref ID</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Package</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Validity</th>
                    <th className="px-6 py-4 text-center">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {data.map((row, i) => (
                    <tr key={i} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors text-xs font-bold text-slate-700 dark:text-slate-300">
                        <td className="px-6 py-4 text-slate-400">{row.id}</td>
                        <td className="px-6 py-4">{row.date}</td>
                        <td className="px-6 py-4 text-blue-600">{row.customer}</td>
                        <td className="px-6 py-4">
                            <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded text-[10px] uppercase border border-blue-100 dark:border-blue-800">{row.package}</span>
                        </td>
                        <td className="px-6 py-4">৳{row.amount.toLocaleString()}</td>
                        <td className="px-6 py-4">{row.validity}</td>
                        <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Success
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const SummaryReport = () => (
    <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-xs font-bold opacity-80 uppercase tracking-widest mb-1">Total Collection</p>
                    <h2 className="text-4xl font-black">৳458,200</h2>
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-2 py-1 rounded-lg">
                        <ArrowUpRight size={14} /> +12.5% vs last month
                    </div>
                </div>
                <TrendingUp className="absolute -right-4 -bottom-4 opacity-20" size={120} />
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-xs font-bold opacity-80 uppercase tracking-widest mb-1">Total Net Income</p>
                    <h2 className="text-4xl font-black">৳124,500</h2>
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-2 py-1 rounded-lg">
                        <ArrowUpRight size={14} /> Profit Margin 27%
                    </div>
                </div>
                <DollarSign className="absolute -right-4 -bottom-4 opacity-20" size={120} />
            </div>
            <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-xs font-bold opacity-80 uppercase tracking-widest mb-1">Expenses</p>
                    <h2 className="text-4xl font-black">৳333,700</h2>
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-2 py-1 rounded-lg">
                        <ArrowDownLeft size={14} /> -2.4% reduced
                    </div>
                </div>
                <CreditCard className="absolute -right-4 -bottom-4 opacity-20" size={120} />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Revenue Breakdown</h3>
                <div className="space-y-4">
                    {['Internet Service', 'Installation Fees', 'Static IP Charges', 'Router Sales'].map((item, i) => (
                        <div key={i} className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{item}</span>
                            <div className="flex items-center gap-4 flex-1 mx-4">
                                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full flex-1 overflow-hidden">
                                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${80 - (i * 15)}%` }}></div>
                                </div>
                            </div>
                            <span className="text-sm font-black text-slate-800 dark:text-slate-200">৳{10000 - (i * 1500)}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Recent Activity Logs</h3>
                <div className="space-y-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex items-start gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                <History size={16} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Daily Report Generated</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">System auto-generated report for Feb {14 - i}, 2026</p>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 ml-auto">{i + 1}h ago</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default Reports;
