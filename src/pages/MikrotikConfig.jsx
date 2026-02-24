import React, { useState, useEffect } from 'react';
import {
    ArrowLeft,
    Plug,
    Edit2,
    ShieldCheck,
    Users,
    Search,
    Settings,
    MoreHorizontal,
    AlertTriangle,
    X,
    Database,
    CloudSync,
    UserCheck,
    ChevronDown,
    RefreshCw
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getRouterById, getRouterSecrets, getRouterProfiles, pingRouter, importRouterSecrets } from '../api';

const MikrotikConfig = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('PPPoE');
    const [searchTerm, setSearchTerm] = useState('');
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState('');
    const [router, setRouter] = useState(null);
    const [secrets, setSecrets] = useState([]);
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [importing, setImporting] = useState(false);

    useEffect(() => {
        fetchRouterInfo();
    }, [id]);

    const fetchRouterInfo = async () => {
        try {
            setLoading(true);
            const res = await getRouterById(id);
            setRouter(res.data);
            if (activeTab === 'PPPoE') handleCustomerSync();
        } catch (error) {
            console.error('Error fetching router:', error);
            setToastMsg('রাউটার তথ্য পাওয়া যায়নি');
            setShowToast(true);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckConnection = async () => {
        try {
            setLoading(true);
            const res = await pingRouter(id);
            if (res.data.status === 'Online') {
                setToastMsg('কানেকশন সাকসেসফুল!');
            } else {
                setToastMsg('কানেকশন ফেইলড: ' + (res.data.message || 'Unknown error'));
            }
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        } catch (error) {
            setToastMsg('Error: ' + error.message);
            setShowToast(true);
        } finally {
            setLoading(false);
        }
    };

    const handleCustomerSync = async () => {
        try {
            setLoading(true);
            const res = await getRouterSecrets(id);
            setSecrets(res.data);
            setToastMsg(`${res.data.length} কাস্টমার সিঙ্ক হয়েছে`);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        } catch (error) {
            console.error('Sync error:', error);
            setToastMsg('কাস্টমার সিঙ্ক করতে সমস্যা হয়েছে');
            setShowToast(true);
        } finally {
            setLoading(false);
        }
    };

    const handlePackageSync = async () => {
        try {
            setLoading(true);
            const res = await getRouterProfiles(id);
            setProfiles(res.data);
            setToastMsg(`${res.data.length} প্যাকেজ সিঙ্ক হয়েছে`);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        } catch (error) {
            console.error('Sync error:', error);
            setToastMsg('প্যাকেজ সিঙ্ক করতে সমস্যা হয়েছে');
            setShowToast(true);
        } finally {
            setLoading(false);
        }
    };

    const handleImportToCustomers = async () => {
        try {
            setImporting(true);
            setLoading(true);
            const res = await importRouterSecrets(id);
            setToastMsg(`সফল হয়েছে! ${res.data.imported} জন কাস্টমার ইমপোর্ট হয়েছে।`);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        } catch (error) {
            console.error('Import error:', error);
            setToastMsg('ইমপোর্ট করতে সমস্যা হয়েছে');
            setShowToast(true);
        } finally {
            setImporting(false);
            setLoading(false);
        }
    };

    const filteredSecrets = secrets.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.profile.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredProfiles = profiles.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-0 min-h-screen bg-[#F0F2F5] relative">
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, x: 20 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed top-4 right-4 z-[100] bg-[#2196F3] text-white p-4 rounded-md shadow-lg flex items-center gap-3 min-w-[300px]"
                    >
                        <AlertTriangle size={20} />
                        <span className="font-bold flex-1 text-sm">{toastMsg}</span>
                        <button onClick={() => setShowToast(false)} className="hover:bg-black/10 p-1 rounded">
                            <X size={16} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="bg-[#2196F3] p-4 text-white shadow-md flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <button
                        onClick={() => navigate('/mikrotik')}
                        className="bg-[#4CAF50] text-white px-3 py-1.5 rounded-md flex items-center gap-2 text-sm font-bold shadow-sm hover:bg-[#43a047] transition-all"
                    >
                        <ArrowLeft size={16} /> Mikrotik
                    </button>
                    <h2 className="text-2xl font-bold flex-1 text-center md:text-left">
                        Mikrotik Configuration
                    </h2>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                    <button
                        onClick={handleCheckConnection}
                        disabled={loading}
                        className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-4 py-1.5 rounded-md text-sm font-bold flex items-center gap-2 transition-all disabled:opacity-50"
                    >
                        Check Connection <Plug size={16} />
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-4 py-1.5 rounded-md text-sm font-bold flex items-center gap-2 transition-all">
                        Edit <Edit2 size={16} />
                    </button>
                </div>
            </div>

            <div className="bg-white border-b border-slate-200">
                <div className="flex">
                    {[
                        { id: 'PPPoE', label: 'Customers (PPPoE)' },
                        { id: 'Profiles', label: 'Packages (Profiles)' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                if (tab.id === 'PPPoE' && secrets.length === 0) handleCustomerSync();
                                if (tab.id === 'Profiles' && profiles.length === 0) handlePackageSync();
                            }}
                            className={`px-8 py-4 text-sm font-bold transition-all relative ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            {tab.label}
                            {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-8">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 mb-8 flex flex-col md:flex-row justify-between items-start gap-8">
                    <div className="flex flex-col gap-4">
                        <label className="text-slate-500 font-bold text-lg">Select</label>
                        <div className="relative">
                            <select
                                onChange={(e) => {
                                    if (e.target.value === 'customers') navigate('/customers');
                                }}
                                className="appearance-none bg-white border border-slate-200 rounded-md py-2 pl-4 pr-10 min-w-[200px] font-medium outline-none text-slate-700 hover:border-blue-400 transition-all cursor-pointer"
                            >
                                <option value="pppoe">PPPoE Service</option>
                                <option value="customers">➔ Go to Customer List</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1 text-sm flex-1">
                        <p className="font-bold text-slate-500">Router Name : <span className="text-slate-800">{router?.name || '...'}</span></p>
                        <p className="font-bold text-slate-500">Username : <span className="text-slate-800">{router?.username || '...'}</span></p>
                        <p className="font-bold text-slate-500">Host/IP : <span className="text-slate-800">{router?.host || '...'}</span></p>
                        <p className="font-bold text-slate-500">API Port : <span className="text-slate-800">{router?.port || '...'}</span></p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <button onClick={handlePackageSync} className="border border-blue-500 text-blue-600 px-6 py-1.5 rounded-md text-sm font-bold hover:bg-blue-50 transition-all flex items-center gap-2 justify-center">
                            Package Sync <ShieldCheck size={16} />
                        </button>
                        <button onClick={handleCustomerSync} className="border border-blue-500 text-blue-600 px-6 py-1.5 rounded-md text-sm font-bold hover:bg-blue-50 transition-all flex items-center gap-2 justify-center">
                            Customer Sync <UserCheck size={16} />
                        </button>
                        <button
                            onClick={handleImportToCustomers}
                            disabled={importing || loading}
                            className="bg-green-600 text-white px-6 py-1.5 rounded-md text-sm font-bold hover:bg-green-700 transition-all flex items-center gap-2 justify-center shadow-sm disabled:opacity-50"
                        >
                            {importing ? 'Importing...' : 'Add to Customers'} <Users size={16} />
                        </button>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="bg-[#2196F3] rounded-md p-2 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-md border border-white/20">
                            <div className="p-1 rounded bg-white/20">
                                <Settings size={14} className="text-white" />
                            </div>
                            <span className="text-white text-sm font-bold">Total Entries:</span>
                            <span className="text-white text-sm font-bold bg-white/20 px-3 py-0.5 rounded-full">
                                {activeTab === 'PPPoE' ? filteredSecrets.length : filteredProfiles.length}
                            </span>
                        </div>
                        <div className="relative w-full md:w-64">
                            <input
                                type="text"
                                placeholder="Search here..."
                                className="w-full bg-white/10 border border-white/20 rounded-md py-1.5 pl-4 pr-10 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60" size={16} />
                        </div>
                    </div>

                    <div className="bg-white rounded-md shadow-sm border border-slate-200 overflow-hidden min-h-[400px]">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center p-20 text-slate-400 gap-4">
                                <RefreshCw className="animate-spin text-blue-500" size={40} />
                                <span className="font-bold">Syncing with MikroTik...</span>
                            </div>
                        ) : activeTab === 'PPPoE' ? (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-slate-500 text-sm font-bold border-b border-slate-100 bg-slate-50">
                                        <th className="px-6 py-4 w-16">#</th>
                                        <th className="px-6 py-4">Username</th>
                                        <th className="px-6 py-4">Service</th>
                                        <th className="px-6 py-4">Profile</th>
                                        <th className="px-6 py-4">Remote Address</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredSecrets.map((item, index) => (
                                        <tr key={item['.id'] || `secret-${index}`} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-bold text-slate-400">{index + 1}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-slate-800">{item.name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-500 font-medium">{item.service}</td>
                                            <td className="px-6 py-4">
                                                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[11px] font-bold border border-blue-100">
                                                    {item.profile}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-500 font-mono text-[12px]">{item['remote-address'] || 'dynamic'}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-blue-500 p-2 rounded-full hover:bg-blue-50 transition-colors">
                                                    <MoreHorizontal size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredSecrets.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center py-20">
                                                <div className="flex flex-col items-center text-slate-300">
                                                    <Database size={48} className="mb-2 opacity-20" />
                                                    <p className="font-bold">No PPPoE Secrets found</p>
                                                    <p className="text-xs">Try clicking Customer Sync</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        ) : (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-slate-500 text-sm font-bold border-b border-slate-100 bg-slate-50">
                                        <th className="px-6 py-4 w-16">#</th>
                                        <th className="px-6 py-4">Profile Name</th>
                                        <th className="px-6 py-4">Local Address</th>
                                        <th className="px-6 py-4">Remote Address</th>
                                        <th className="px-6 py-4">Rate Limit (Rx/Tx)</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredProfiles.map((item, index) => (
                                        <tr key={item['.id'] || `profile-${index}`} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-bold text-slate-400">{index + 1}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-slate-800">{item.name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-500">{item['local-address'] || 'none'}</td>
                                            <td className="px-6 py-4 text-sm text-slate-500">{item['remote-address'] || 'none'}</td>
                                            <td className="px-6 py-4">
                                                <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 text-slate-600">
                                                    {item['rate-limit'] || 'No Limit'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-blue-500 p-2 rounded-full hover:bg-blue-50 transition-colors">
                                                    <MoreHorizontal size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredProfiles.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center py-20">
                                                <div className="flex flex-col items-center text-slate-300">
                                                    <CloudSync size={48} className="mb-2 opacity-20" />
                                                    <p className="font-bold">No Profiles found</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MikrotikConfig;
