import React, { useState, useEffect } from 'react';
import {
    Users,
    Search,
    Plus,
    Filter,
    MoreHorizontal,
    CheckCircle2,
    XCircle,
    Clock,
    MapPin,
    Phone,
    X,
    RefreshCw,
    Download,
    Settings,
    User,
    CreditCard,
    FileText,
    MessageSquare,
    Trash2,
    Activity,
    Clipboard,
    Ticket,
    ChevronDown,
    Menu,
    LogOut,
    Bell,
    Moon,
    Grid,
    Package,
    DollarSign,
    Lock,
    Globe,
    Calendar,
    Mail,
    FileEdit,
    Tag,
    Info,
    Zap,
    Receipt,
    Database,
    Sun,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';

import { getClients, createClient, rechargeClient, updateClient, getRouters, deleteClient, addClientNote, getClientInvoices, getActiveMikrotikUsers } from '../api';
import ReportModal from '../components/ReportModal';
import BandwidthModal from '../components/BandwidthModal';
import { Wifi, WifiOff } from 'lucide-react';



import { useTheme } from '../context/ThemeContext';

import Header from '../components/Header';

const Customers = ({ user }) => {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const { type } = useParams();
    const [searchTerm, setSearchTerm] = useState('');

    const [customers, setCustomers] = useState([]);
    const [routers, setRouters] = useState([]);
    const [activeUsers, setActiveUsers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isRechargeOpen, setIsRechargeOpen] = useState(false);
    const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [isBandwidthModalOpen, setIsBandwidthModalOpen] = useState(false);
    const [noteContent, setNoteContent] = useState('');

    const [transactions, setTransactions] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);



    // Helper to safely format dates
    const formatDate = (dateString, time = false) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return 'N/A';
        return time
            ? date.toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
            : date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    };
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [newCustomer, setNewCustomer] = useState({
        customerId: '',
        mikrotik: '',
        package: '',
        bill: 0,
        balance: 0,
        pppoeName: '',
        password: '',
        area: '',
        subArea: '',
        name: '',
        phone: '',
        nid: '',
        birthDate: '',
        address: '',
        email: '',
        billingCycle: new Date().toISOString().slice(0, 16).replace('T', ' '),
        connectionDate: new Date().toISOString().slice(0, 16).replace('T', ' '),
        connectionFee: 0,
        billingType: 'Prepaid',
        division: '',
        district: '',
        upazila: '',
        comment: '',
        status: 'Active',
        referenceName: '',
        referenceMobile: '',
        autoConnection: true
    });

    useEffect(() => {
        fetchCustomers();
        fetchRouters();
        if (type === 'active-pppoe') {
            fetchActiveUsers();
        }
    }, [type]);

    const fetchRouters = async () => {
        try {
            const response = await getRouters();
            setRouters(response.data);
        } catch (error) {
            console.error('Error fetching routers:', error);
        }
    };

    const fetchActiveUsers = async () => {
        try {
            const response = await getActiveMikrotikUsers();
            setActiveUsers(response.data || []);
        } catch (error) {
            console.error('Error fetching active users:', error);
        }
    };


    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const response = await getClients();
            setCustomers(response.data);
        } catch (error) {
            console.error('Error fetching customers:', error);
            // Dummy data to simulate the look
            setCustomers([
                { _id: '1166', name: 'orbit', username: 'orbit', zone: 'N/A', phone: 'N/A', status: 'Active', package: '12MB', balance: 500, bill: 300, date: '2026/03/09', paid: true },
                { _id: '1168', name: 'netfee3_pppoe_user776306', username: 'netfee3_pppoe_user776306', zone: 'N/A', phone: 'N/A', status: 'Active', package: '100Mbps', balance: 998, bill: 0, date: '2026/03/01', paid: true },
                { _id: 'R1234', name: 'Ras', username: 'R1234', zone: 'Bepari Bari', phone: '01312457890', status: 'Active', package: '5 Mbps', balance: -1425, bill: 475, date: '2026/03/10', paid: false },
                { _id: '2002', name: 'nasir', username: 'asgonasir', zone: 'N/A', phone: 'N/A', status: 'Active', package: '100Mbps', balance: 494, bill: 300, date: '2026/03/10', paid: false },
                { _id: 's102030', name: 'Saiful Sarker', username: 'sarker', zone: 'à¦¬à¦°à§à¦¯à¦¼à¦¾à¦®à¦¨à¦ªà§à¦° à¦¯à¦¾à¦¤à¦¾à¦ªà§à¦° à¦®à§à¦¦à¦¨à¦¨à¦—à¦°', phone: '01988606161', status: 'Inactive', package: '6Mbps', balance: 800, bill: 800, date: '2026/02/01', paid: true },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this customer from both local database and MikroTik?')) {
            try {
                await deleteClient(id);
                fetchCustomers();
            } catch (error) {
                console.error('Error deleting customer:', error);
            }
        }
    };

    const handleAddCustomer = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode && selectedCustomer) {
                await updateClient(selectedCustomer._id, newCustomer);
            } else {
                await createClient(newCustomer);
            }
            setIsModalOpen(false);
            setIsEditMode(false);
            fetchCustomers();
            resetForm();
        } catch (error) {
            console.error('Error saving customer:', error);
        }
    };


    const resetForm = () => {
        setNewCustomer({
            customerId: '', mikrotik: '', package: '', bill: 0, balance: 0,
            pppoeName: '', password: '', area: '', subArea: '', name: '',
            phone: '', nid: '', birthDate: '', address: '', email: '',
            billingCycle: new Date().toISOString().slice(0, 16).replace('T', ' '),
            connectionDate: new Date().toISOString().slice(0, 16).replace('T', ' '),
            connectionFee: 0, billingType: 'Prepaid', division: '', district: '',
            upazila: '', comment: '', status: 'Active', referenceName: '',
            referenceMobile: '', autoConnection: true
        });
    };

    const calculateDaysLeft = (dateStr) => {
        const target = new Date(dateStr);
        const today = new Date();
        const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
        return diff;
    };

    const isUserActive = (username) => {
        if (!activeUsers || activeUsers.length === 0) return false;
        return activeUsers.some(u => u.name === username);
    };

    const filteredCustomers = customers.filter(c => {
        const matchesSearch = String(c.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(c.username || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(c.phone || '').includes(searchTerm);

        if (!type) return matchesSearch;

        if (type === 'pppoe') return matchesSearch && (c.pppoeName || c.username);
        if (type === 'active-pppoe') return matchesSearch && (c.pppoeName || c.username) && isUserActive(c.pppoeName || c.username);
        if (type === 'static') return matchesSearch && (!c.pppoeName && !c.username); // Simplified logic
        // ... add more as needed

        return matchesSearch;
    });

    const getPageTitle = () => {
        if (!type) return 'All Customers';
        return type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') + ' Customers';
    };


    return (
        <div className="min-h-screen bg-[#f4f7f6] dark:bg-slate-950 transition-colors duration-300">
            <Header
                user={user}
                title={getPageTitle()}
                subTitle="Detailed Customer Records & Billing Status"
            />

            <div className="p-8">
                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-300">
                    {/* Blue Card Header */}
                    <div className="bg-[#0088cc] px-6 py-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            {getPageTitle()}
                        </h2>

                        <div className="flex items-center gap-2">
                            <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                <Settings size={20} />
                            </button>
                            <button onClick={fetchCustomers} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                <RefreshCw size={20} />
                            </button>
                            <button onClick={() => setIsModalOpen(true)} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                <Plus size={24} />
                            </button>
                            <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                <LogOut size={20} className="rotate-180" />
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards Section */}
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[
                            { label: 'Total Customer', count: customers.length, icon: <Users className="text-white" />, color: 'bg-teal-500', subText: 'New Customer', subCount: 0 },
                            { label: 'Active Customer', count: customers.filter(c => c.status === 'Active').length, icon: <Activity className="text-white" />, color: 'bg-blue-500', subText: 'New Customer', subCount: '0 / ৳0' },
                            { label: 'Paid Customer', count: customers.filter(c => Number(c.balance || 0) <= 0).length, icon: <CheckCircle2 className="text-white" />, color: 'bg-green-500', subText: 'New Customer', subCount: '0 / ৳0' },
                            { label: 'Unpaid Customer', count: customers.filter(c => Number(c.balance || 0) > 0).length, icon: <DollarSign className="text-white" />, color: 'bg-amber-500', subText: 'New Customer', subCount: '0 / ৳0' },
                            { label: 'Expired Customer', count: customers.filter(c => calculateDaysLeft(c.date) <= 0).length, icon: <Clock className="text-white" />, color: 'bg-rose-500', subText: 'New Customer', subCount: '0 / ৳0' },
                            { label: 'Inactive Customer', count: customers.filter(c => c.status !== 'Active').length, icon: <Lock className="text-white" />, color: 'bg-slate-500', subText: 'New Customer', subCount: '0 / ৳0' },
                        ].map((stat, i) => (

                            <div key={i} className={`${stat.color} rounded-xl p-5 text-white shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-all duration-300`}>
                                <div className="flex justify-between items-start relative z-10">
                                    <div className="space-y-1">
                                        <p className="text-sm font-bold opacity-90">{stat.label}</p>
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 bg-white/20 rounded-lg">
                                                {stat.icon}
                                            </div>
                                            <h3 className="text-3xl font-black">{stat.count}</h3>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-[10px] font-bold uppercase tracking-wider relative z-10">
                                    <span>{stat.subText}</span>
                                    <span className="bg-white/20 px-2 py-0.5 rounded-full">{stat.subCount}</span>
                                </div>
                                <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-150 transition-transform duration-500">
                                    {React.cloneElement(stat.icon, { size: 100 })}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Filter Bar */}
                    <div className="bg-[#1a4b8c] px-6 py-3 flex flex-wrap items-center gap-6 text-white text-xs font-bold border-b border-white/5">
                        <div className="flex items-center gap-2">
                            <Grid size={16} className="text-white/60" />
                            <span>List View:</span>
                            <span className="bg-white/20 px-2 py-0.5 rounded ml-1">Table</span>
                        </div>
                        <div className="flex items-center gap-2 ml-auto">
                            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-md px-3 py-1.5">
                                <Calendar size={14} className="text-white/60" />
                                <span>Feb/2026</span>
                            </div>
                            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-1.5 rounded-md font-bold transition-all shadow-lg active:scale-95">
                                Filter
                            </button>
                        </div>
                        <div className="w-full md:w-64 relative mt-2 md:mt-0">
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" size={14} />
                            <input
                                type="text"
                                placeholder="Search Customer..."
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
                                <tr className="text-[11px] font-bold text-blue-900 dark:text-blue-400 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                                    <th className="px-6 py-4 w-10">
                                        <input type="checkbox" className="rounded border-slate-300 bg-white" />
                                    </th>
                                    {type === 'active-pppoe' && (
                                        <th className="px-2 py-4 w-10 text-center">
                                            <Wifi size={14} className="mx-auto text-slate-400" />
                                        </th>
                                    )}
                                    <th className="px-3 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                        <div className="flex items-center gap-1 uppercase">ID <ChevronDown size={12} className="text-blue-500" /></div>
                                    </th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                        <div className="flex items-center gap-1 uppercase">Name/PPPoE <ChevronDown size={12} /></div>
                                    </th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase">Mobile/Address</th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase">Package</th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase whitespace-nowrap">Bill/Balance</th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase whitespace-nowrap">Bill/Promise Date</th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase">Day Left</th>
                                    <th className="px-4 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase text-center">Status</th>
                                    <th className="px-4 py-4 uppercase text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                {loading ? (
                                    <tr>
                                        <td colSpan="11" className="px-6 py-20 text-center text-slate-400 animate-pulse">
                                            Loading customer data...
                                        </td>
                                    </tr>
                                ) : filteredCustomers.map((c, index) => (
                                    <tr key={`${c._id}-${index}`} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/20 transition-colors">
                                        <td className="px-6 py-4">
                                            <input type="checkbox" className="rounded border-slate-300" />
                                        </td>
                                        {type === 'active-pppoe' && (
                                            <td className="px-2 py-4 text-center">
                                                {isUserActive(c.pppoeName || c.username) ? (
                                                    <Wifi size={16} className="mx-auto text-emerald-500" />
                                                ) : (
                                                    <WifiOff size={16} className="mx-auto text-rose-500" />
                                                )}
                                            </td>
                                        )}
                                        <td className={`px-3 py-4 text-xs font-bold cursor-pointer hover:underline ${Number(c.balance || 0) <= 0 ? 'text-emerald-500' : 'text-rose-500'}`} onClick={() => navigate(`/customers/profile/${c._id}`)}>
                                            {c.customerId || index + 1}
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="space-y-0.5 cursor-pointer group" onClick={() => navigate(`/customers/profile/${c._id}`)}>
                                                <div className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{c.name || 'Anonymous'}</div>
                                                <div className="text-[10px] text-slate-400 font-medium group-hover:text-blue-400 transition-colors">{c.pppoeName || c.username || 'no-login'}</div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <div className="flex flex-col items-center gap-1">
                                                <div className={`px-2.5 py-1 rounded-full text-[9px] font-black tracking-wider flex items-center gap-1 leading-none ${Number(c.balance || 0) <= 0
                                                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-200'
                                                    : 'bg-rose-500/10 text-rose-600 border border-rose-200'
                                                    }`}>
                                                    {Number(c.balance || 0) <= 0 ? (
                                                        <> <CheckCircle2 size={10} /> PAID </>
                                                    ) : (
                                                        <> <XCircle size={10} /> UNPAID </>
                                                    )}
                                                </div>
                                                <div className={`px-2.5 py-0.5 rounded-full text-[8px] font-bold tracking-widest leading-none ${String(c.status).toLowerCase() === 'active'
                                                    ? 'bg-blue-600/90 text-white'
                                                    : 'bg-slate-400 text-white'
                                                    }`}>
                                                    {(c.status || 'Inactive').toUpperCase()}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                                                    <div className="p-1 bg-cyan-50 rounded text-cyan-500"><Phone size={10} /></div> {c.phone || 'N/A'}
                                                </div>
                                                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium tracking-tight">
                                                    <div className="p-1 bg-slate-50 rounded text-slate-400"><MapPin size={10} /></div> {c.zone || 'N/A'}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold uppercase border border-blue-100">
                                                {c.package || 'No Plan'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 font-mono">
                                            <div className="space-y-1">
                                                <div className="text-[10px] font-bold text-slate-700">Bill: ৳{Number(c.bill || 0).toLocaleString()}</div>
                                                <div className={`text-[10px] font-bold flex items-center gap-1 ${Number(c.balance || 0) <= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${Number(c.balance || 0) <= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                                                    Due: ৳{Math.max(0, Number(c.balance || 0)).toLocaleString()}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <div className={`inline-flex flex-col items-center justify-center p-1.5 min-w-[45px] rounded-xl border ${calculateDaysLeft(c.date) > 5
                                                ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                                                : calculateDaysLeft(c.date) > 0
                                                    ? 'bg-amber-50 border-amber-100 text-amber-700'
                                                    : 'bg-rose-50 border-rose-100 text-rose-700'
                                                }`}>
                                                <span className="text-[14px] font-black leading-none">{calculateDaysLeft(c.date) || 0}</span>
                                                <span className="text-[8px] font-bold uppercase opacity-60 mt-0.5">Days</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-center relative">
                                            <button
                                                onClick={() => setActiveDropdown(activeDropdown === c._id ? null : c._id)}
                                                className="p-1.5 rounded-full hover:bg-slate-100 text-blue-500"
                                            >
                                                <MoreHorizontal size={18} />
                                            </button>

                                            <AnimatePresence>
                                                {activeDropdown === c._id && (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.9, y: -10 }}
                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.9, y: -10 }}
                                                        className="absolute right-full mr-2 top-0 z-50 bg-blue-600 rounded-lg shadow-2xl py-2 min-w-[200px]"
                                                    >
                                                        {(() => {
                                                            const actions = [
                                                                {
                                                                    icon: <Database size={14} />, label: 'Bandwidth', onClick: () => {
                                                                        setSelectedCustomer(c);
                                                                        setIsBandwidthModalOpen(true);
                                                                        setActiveDropdown(null);
                                                                    }
                                                                },
                                                                { icon: <Lock size={14} />, label: 'MAC-Binding', onClick: () => { } },
                                                                { icon: <User size={14} />, label: 'Profile', onClick: () => navigate(`/customers/profile/${c._id}`) },
                                                                {
                                                                    icon: <CreditCard size={14} />, label: 'Recharge', onClick: () => {
                                                                        setSelectedCustomer(c);
                                                                        setIsRechargeOpen(true);
                                                                        setActiveDropdown(null);
                                                                    }
                                                                },
                                                                {
                                                                    icon: <Plus size={14} />, label: 'Edit', onClick: () => {
                                                                        setSelectedCustomer(c);
                                                                        setNewCustomer({ ...c }); // Pre-fill with actual user data
                                                                        setIsEditMode(true);
                                                                        setIsModalOpen(true);
                                                                        setActiveDropdown(null);
                                                                    }
                                                                },
                                                                {
                                                                    icon: <FileText size={14} />, label: 'Report', onClick: async () => {
                                                                        try {
                                                                            const res = await getClientInvoices(c._id);
                                                                            setTransactions(res.data);
                                                                            setSelectedCustomer(c);

                                                                            setIsReportModalOpen(true);
                                                                            setActiveDropdown(null);
                                                                        } catch (err) {
                                                                            console.error("Error fetching report:", err);
                                                                        }
                                                                    }
                                                                },
                                                                {
                                                                    icon: <Clipboard size={14} />, label: 'Note', onClick: () => {
                                                                        setSelectedCustomer(c);
                                                                        setNoteContent(''); // Reset note content
                                                                        setIsNoteModalOpen(true);
                                                                        setActiveDropdown(null);
                                                                    }
                                                                },
                                                                {
                                                                    icon: <Trash2 size={14} />, label: 'Delete', onClick: () => {
                                                                        handleDelete(c._id);
                                                                        setActiveDropdown(null);
                                                                    }
                                                                },
                                                                { icon: <MessageSquare size={14} />, label: 'Message' },
                                                                { icon: <RefreshCw size={14} />, label: 'Transfer to Reseller' },
                                                                { icon: <Ticket size={14} />, label: 'Open Support Ticket' },
                                                                { icon: <FileText size={14} />, label: 'Invoices' },
                                                                { icon: <Activity size={14} />, label: 'Activity Log' },
                                                                { icon: <Download size={14} />, label: 'Data Usage Report' },
                                                            ];

                                                            if (type === 'active-pppoe' && c.status === 'Active' && (c.pppoeName || c.username)) {
                                                                return actions.filter(item => ['Bandwidth', 'MAC-Binding'].includes(item.label));
                                                            }
                                                            return actions;
                                                        })().map((item, i) => (
                                                            <button
                                                                key={i}
                                                                onClick={item.onClick}
                                                                className="w-full px-4 py-2 text-left text-white hover:bg-white/10 flex items-center gap-3 text-xs font-medium transition-colors border-b border-white/5 last:border-0"
                                                            >
                                                                {item.icon}
                                                                {item.label}
                                                            </button>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal - Kept minimal for now to match style */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-8"
                        >
                            <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                                <h3 className="text-xl font-bold text-slate-800">{isEditMode ? 'Edit Subscriber' : 'New Subscriber'}</h3>
                                <button onClick={() => { setIsModalOpen(false); setIsEditMode(false); resetForm(); }} className="text-slate-400 hover:text-slate-800 p-2 rounded-full hover:bg-slate-100 transition-all">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleAddCustomer} className="space-y-4 max-h-[70vh] overflow-y-auto px-1 custom-scrollbar">
                                {/* Row 1 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Customer ID <span className="text-rose-500">*</span></label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. ID: ABC-123-XYZ" value={newCustomer.customerId} onChange={e => setNewCustomer({ ...newCustomer, customerId: e.target.value })} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Mikrotik <span className="text-rose-500">*</span></label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.mikrotik} onChange={e => setNewCustomer({ ...newCustomer, mikrotik: e.target.value })} required>
                                            <option value="">Select Mikrotik</option>
                                            {routers.map(r => (
                                                <option key={r._id} value={r._id}>{r.name}</option>
                                            ))}
                                            {routers.length === 0 && <option value="MikroTik-Main">MikroTik-Main (Demo)</option>}
                                        </select>

                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Package <span className="text-rose-500">*</span></label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.package} onChange={e => setNewCustomer({ ...newCustomer, package: e.target.value })} required>
                                            <option value="">Select Package</option>
                                            <option value="5Mbps">5 Mbps (500৳)</option>
                                            <option value="10Mbps">10 Mbps (800৳)</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Row 2 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Monthly Fee <span className="text-rose-500">*</span></label>
                                        <input type="number" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.bill} onChange={e => setNewCustomer({ ...newCustomer, bill: Number(e.target.value) })} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Balance</label>
                                        <input type="number" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.balance} onChange={e => setNewCustomer({ ...newCustomer, balance: Number(e.target.value) })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">PPPoE Name <span className="text-rose-500">*</span></label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. PPPoE-Name" value={newCustomer.pppoeName} onChange={e => setNewCustomer({ ...newCustomer, pppoeName: e.target.value })} required />
                                    </div>
                                </div>

                                {/* Row 3 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Password <span className="text-rose-500">*</span></label>
                                        <input type="password" name="NF-PASSWORD" autocomplete="new-password" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. Password: ********" value={newCustomer.password} onChange={e => setNewCustomer({ ...newCustomer, password: e.target.value })} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Select Area <span className="text-rose-500">*</span></label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.area} onChange={e => setNewCustomer({ ...newCustomer, area: e.target.value })} required>
                                            <option value="">Select Area</option>
                                            <option value="Area-1">Dhanmondi</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Select Sub-Area <span className="text-rose-500">*</span></label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.subArea} onChange={e => setNewCustomer({ ...newCustomer, subArea: e.target.value })} required>
                                            <option value="">Select Sub-Area</option>
                                            <option value="Sub-1">Road 12</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Row 4 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Name <span className="text-rose-500">*</span></label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. Name" value={newCustomer.name} onChange={e => setNewCustomer({ ...newCustomer, name: e.target.value })} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Mobile <span className="text-rose-500">*</span></label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. 01XXXXXXXXX" value={newCustomer.phone} onChange={e => setNewCustomer({ ...newCustomer, phone: e.target.value })} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">NID No</label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. 10,13 or 17 digits" value={newCustomer.nid} onChange={e => setNewCustomer({ ...newCustomer, nid: e.target.value })} />
                                    </div>
                                </div>

                                {/* Row 5 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Birth Date</label>
                                        <input type="date" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.birthDate} onChange={e => setNewCustomer({ ...newCustomer, birthDate: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Address</label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="Address" value={newCustomer.address} onChange={e => setNewCustomer({ ...newCustomer, address: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">E-mail</label>
                                        <input type="email" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="***@mail.com" value={newCustomer.email} onChange={e => setNewCustomer({ ...newCustomer, email: e.target.value })} />
                                    </div>
                                </div>

                                {/* Row 6 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Billing Cycle <span className="text-rose-500">*</span></label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.billingCycle} onChange={e => setNewCustomer({ ...newCustomer, billingCycle: e.target.value })} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Connection Date</label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.connectionDate} onChange={e => setNewCustomer({ ...newCustomer, connectionDate: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Connection Fee</label>
                                        <input type="number" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.connectionFee} onChange={e => setNewCustomer({ ...newCustomer, connectionFee: Number(e.target.value) })} />
                                    </div>
                                </div>

                                {/* Row 7 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Billing Type <span className="text-rose-500">*</span></label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.billingType} onChange={e => setNewCustomer({ ...newCustomer, billingType: e.target.value })} required>
                                            <option value="Prepaid">Prepaid</option>
                                            <option value="Postpaid">Postpaid</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Select Division</label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.division} onChange={e => setNewCustomer({ ...newCustomer, division: e.target.value })}>
                                            <option value="">Select Division</option>
                                            <option value="Dhaka">Dhaka</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Select District</label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.district} onChange={e => setNewCustomer({ ...newCustomer, district: e.target.value })}>
                                            <option value="">Select District</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Row 8 */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Select Upazila/Thana</label>
                                        <select className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" value={newCustomer.upazila} onChange={e => setNewCustomer({ ...newCustomer, upazila: e.target.value })}>
                                            <option value="">Select Upazila/Thana</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Comment</label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="Comment" value={newCustomer.comment} onChange={e => setNewCustomer({ ...newCustomer, comment: e.target.value })} />
                                    </div>
                                </div>

                                {/* Row 9 Status & Checkbox */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500 flex items-center gap-1">Status <span className="text-rose-500">*</span></label>
                                        <div className="flex gap-4">
                                            {['Active', 'Inactive', 'Expired'].map(st => (
                                                <label key={st} className="flex items-center gap-1.5 cursor-pointer">
                                                    <input type="radio" name="status" checked={newCustomer.status === st} onChange={() => setNewCustomer({ ...newCustomer, status: st })} className="w-3 h-3 accent-blue-600" />
                                                    <span className="text-xs text-slate-600 font-medium">{st}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-500">Automatic Connection On/Off</label>
                                        <div className="flex gap-6">
                                            <label className="flex items-center gap-1.5 cursor-pointer">
                                                <input type="checkbox" checked={newCustomer.autoConnection} onChange={e => setNewCustomer({ ...newCustomer, autoConnection: e.target.checked })} className="w-3.5 h-3.5 accent-blue-600 rounded" />
                                                <span className="text-xs text-slate-600 font-medium">Will continue</span>
                                            </label>
                                            <label className="flex items-center gap-1.5 cursor-pointer opacity-50">
                                                <input type="checkbox" disabled className="w-3.5 h-3.5 rounded" />
                                                <span className="text-xs text-slate-600 font-medium">Next Month</span>
                                                <Info size={12} className="text-blue-500" />
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Row 10 Reference */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Reference Name</label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. Name" value={newCustomer.referenceName} onChange={e => setNewCustomer({ ...newCustomer, referenceName: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500">Reference Mobile</label>
                                        <input type="text" className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md outline-none focus:border-emerald-500 transition-colors" placeholder="+8801XXXXXXXXX" value={newCustomer.referenceMobile} onChange={e => setNewCustomer({ ...newCustomer, referenceMobile: e.target.value })} />
                                    </div>
                                </div>

                                <div className="pt-6 flex justify-end gap-3 border-t border-slate-100 mt-4">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded font-bold text-xs transition-colors">
                                        Cancel
                                    </button>
                                    <button type="submit" className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs transition-colors shadow-lg shadow-emerald-100">
                                        {isEditMode ? 'Update Customer' : 'Submit'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Note Modal */}
            <AnimatePresence>
                {isNoteModalOpen && selectedCustomer && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-lg w-full max-w-lg shadow-2xl overflow-hidden"
                        >
                            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-800">{selectedCustomer.name}</h3>
                                <button onClick={() => setIsNoteModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6">
                                {/* Existing Notes Display - mimicking "Data Not Found!" from screenshot if empty */}
                                <div className="mb-4 text-center py-4 text-slate-500 text-sm border-b border-slate-50">
                                    {selectedCustomer.notes && selectedCustomer.notes.length > 0 ? (
                                        <ul className="text-left space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                                            {selectedCustomer.notes.map((note, idx) => (
                                                <li key={idx} className="bg-slate-50 p-2 rounded border border-slate-100 text-xs">
                                                    <div className="flex justify-between text-slate-400 text-[10px] mb-1">
                                                        <span>{new Date(note.createdAt).toLocaleString()}</span>
                                                    </div>
                                                    <div>{note.text}</div>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span>Data Not Found!</span>
                                    )}
                                </div>

                                <textarea
                                    className="w-full border border-slate-200 rounded-md p-3 text-sm focus:outline-none focus:border-emerald-500 min-h-[100px]"
                                    placeholder="Note"
                                    value={noteContent}
                                    onChange={(e) => setNoteContent(e.target.value)}
                                ></textarea>

                                <div className="mt-4 flex justify-end gap-2">
                                    <button
                                        onClick={() => setIsNoteModalOpen(false)}
                                        className="px-4 py-1.5 border border-slate-300 text-slate-600 rounded text-sm font-semibold hover:bg-slate-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={async () => {
                                            try {
                                                if (!noteContent.trim()) return;
                                                await addClientNote(selectedCustomer._id, noteContent);
                                                setIsNoteModalOpen(false);
                                                fetchCustomers(); // Refresh to get the new note
                                            } catch (error) {
                                                console.error('Error adding note:', error);
                                            }
                                        }}
                                        className="px-4 py-1.5 border border-emerald-600 text-emerald-600 rounded text-sm font-semibold hover:bg-emerald-50 transition-colors"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            {/* Report Modal */}
            <ReportModal
                isOpen={isReportModalOpen}
                onClose={() => setIsReportModalOpen(false)}
                customer={selectedCustomer}
                transactions={transactions}
            />
            {/* Recharge Modal */}
            <AnimatePresence>
                {isRechargeOpen && selectedCustomer && (
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-[32px] w-full max-w-[500px] shadow-2xl overflow-hidden"
                        >
                            {/* Modal Header */}
                            <div className="px-8 pt-8 pb-4 flex justify-between items-center border-b border-slate-50">
                                <h3 className="text-2xl font-black text-slate-800">Recharge</h3>
                                <button onClick={() => setIsRechargeOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                    <X size={24} className="text-slate-400" />
                                </button>
                            </div>

                            <form className="p-8 space-y-6" onSubmit={async (e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const data = {
                                    amount: formData.get('bill'),
                                    discount: formData.get('discount'),
                                    billType: formData.get('billType'),
                                    billingType: formData.get('billingType'),
                                    medium: formData.get('medium'),
                                    months: ['January'] // Fixed for now
                                };
                                try {
                                    await rechargeClient(selectedCustomer._id, { ...data, rechargedBy: user?._id });
                                    setIsRechargeOpen(false);
                                    fetchCustomers();
                                } catch (err) {
                                    console.error(err);
                                    alert(err.response?.data?.message || err.message || "Recharge failed");
                                }
                            }}>
                                {/* Info Table */}
                                <div className="border border-emerald-500 rounded-lg overflow-hidden">
                                    <table className="w-full text-xs">
                                        <tbody className="divide-y divide-slate-100">
                                            <tr className="flex">
                                                <td className="w-1/2 p-2 border-r border-slate-100 bg-slate-50/30 text-slate-500 font-medium">ID</td>
                                                <td className="w-1/2 p-2 font-black text-slate-800 uppercase">{selectedCustomer.customerId || 'N/A'}</td>
                                                <td className="w-1/2 p-2 border-r border-l border-slate-100 bg-slate-50/30 text-slate-500 font-medium">PPPoE</td>
                                                <td className="w-1/2 p-2 font-black text-slate-800">{selectedCustomer.pppoeName || selectedCustomer.username}</td>
                                            </tr>
                                            <tr className="flex">
                                                <td className="w-1/2 p-2 border-r border-slate-100 bg-slate-50/30 text-slate-500 font-medium">Name</td>
                                                <td className="w-1/2 p-2 font-black text-slate-800">{selectedCustomer.name}</td>
                                                <td className="w-1/2 p-2 border-r border-l border-slate-100 bg-slate-50/30 text-slate-500 font-medium">Mobile</td>
                                                <td className="w-1/2 p-2 font-black text-blue-600">{selectedCustomer.phone}</td>
                                            </tr>
                                            <tr className="flex">
                                                <td className="w-1/2 p-2 border-r border-slate-100 bg-slate-50/30 text-slate-500 font-medium">Monthly</td>
                                                <td className="w-1/2 p-2 font-black text-blue-600">৳{selectedCustomer.bill || 0}</td>
                                                <td className="w-1/2 p-2 border-r border-l border-slate-100 bg-slate-50/30 text-slate-500 font-medium">Balance</td>
                                                <td className={`w-1/2 p-2 font-black ${selectedCustomer.balance < 0 ? 'text-rose-500' : 'text-emerald-500'}`}>৳{selectedCustomer.balance || 0}</td>
                                            </tr>
                                            <tr className="flex border-t-2 border-emerald-500">
                                                <td className="w-1/2 p-2 border-r border-slate-100 bg-slate-50/30 text-slate-500 font-medium">Connection Fee</td>
                                                <td className="w-1/2 p-2 font-black text-slate-800">৳{selectedCustomer.connectionFee || 0}</td>
                                                <td className="w-1/2 p-2 border-r border-l border-slate-100 bg-slate-50/30 text-emerald-600 font-bold italic">Paid</td>
                                                <td className="w-1/2 p-2 font-black text-emerald-600">0</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div className="text-lg font-black text-blue-600 flex items-center gap-2">
                                    {selectedCustomer.name} Total Amount <span className="text-2xl">৳{Math.abs(selectedCustomer.balance || 0) + (selectedCustomer.bill || 0)}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bill Type *</label>
                                        <select name="billType" className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium focus:border-emerald-500 outline-none">
                                            <option>Bill</option>
                                            <option>Extra</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Billing Type *</label>
                                        <select name="billingType" className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium focus:border-emerald-500 outline-none">
                                            <option>Monthly</option>
                                            <option>Partial</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bill</label>
                                        <input type="number" name="bill" defaultValue={selectedCustomer.bill || 0} className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:border-emerald-500 outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due</label>
                                        <input type="number" readOnly value={Math.abs(selectedCustomer.balance || 0)} className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-400 bg-slate-50 outline-none" />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Medium *</label>
                                    <select name="medium" className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium focus:border-emerald-500 outline-none">
                                        <option>Hand Cash</option>
                                        <option>bKash</option>
                                        <option>Nagad</option>
                                        <option>Rocket</option>
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Discount</label>
                                    <input type="number" name="discount" defaultValue={0} className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:border-emerald-500 outline-none" />
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <button type="submit" className="px-8 py-3 bg-white border-2 border-emerald-500 text-emerald-600 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-all flex items-center gap-2">
                                        Pay <CreditCard size={18} />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            {/* Report Modal */}
            {isReportModalOpen && (
                <ReportModal
                    isOpen={isReportModalOpen}
                    onClose={() => setIsReportModalOpen(false)}
                    transactions={transactions}
                    customer={selectedCustomer}
                />
            )}

            {/* Bandwidth Modal */}
            {isBandwidthModalOpen && selectedCustomer && (
                <BandwidthModal
                    isOpen={isBandwidthModalOpen}
                    onClose={() => setIsBandwidthModalOpen(false)}
                    customer={selectedCustomer}
                />
            )}
        </div>
    );
};

export default Customers;
