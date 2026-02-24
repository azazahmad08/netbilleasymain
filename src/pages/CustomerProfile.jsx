import React, { useState, useEffect } from 'react';
import {
    X, User, MapPin, Phone, Package, Calendar,
    CreditCard, Activity, Edit3, Trash2, Shield,
    ChevronRight, ArrowLeft, RefreshCw, Box,
    Lock, FileText, Clipboard, MessageSquare,
    DollarSign, CheckCircle2, UserCircle, Save,
    Clock, Info, Layout
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { getClientById, updateClient, deleteClient, getRouters, sendClientSMS } from '../api';

const CustomerProfile = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [customer, setCustomer] = useState(null);
    const [routers, setRouters] = useState([]);
    const [activeTab, setActiveTab] = useState('update');
    const [formData, setFormData] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [clientRes, routersRes] = await Promise.all([
                getClientById(id),
                getRouters()
            ]);
            setCustomer(clientRes.data);
            setFormData(clientRes.data);
            setRouters(routersRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching profile data:', error);
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            await updateClient(id, formData);
            await fetchData();
            setSaving(false);
            alert('Profile updated and synced to MikroTik successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            setSaving(false);
            alert('Failed to update profile.');
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this profile from both DB and MikroTik?')) {
            try {
                await deleteClient(id);
                navigate('/customers');
            } catch (error) {
                console.error('Error deleting client:', error);
            }
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <RefreshCw className="animate-spin text-blue-600" size={40} />
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f4f7f6]">
            {/* Header Section */}
            <div className="bg-white px-8 py-6 border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden">
                        <img src={`https://ui-avatars.com/api/?name=${customer.name}&background=0D8ABC&color=fff&size=128`} alt="" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-800 tracking-tight">{customer.name || customer.pppoeName}</h2>
                        <div className="flex items-center gap-4 mt-1">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                <Box size={14} /> ID: {customer.customerId || 'N/A'}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                <UserCircle size={14} /> @{customer.pppoeName || customer.username}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg font-bold text-sm transition-all border border-transparent hover:border-rose-100">
                        <Trash2 size={18} /> Delete Profile
                    </button>
                    <button onClick={() => navigate('/customers')} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
                        <X size={24} />
                    </button>
                </div>
            </div>

            <div className="p-8 grid grid-cols-1 xl:grid-cols-4 gap-8 max-w-[1600px] mx-auto">

                {/* Left Side: Stats & Details Summary */}
                <div className="xl:col-span-1 space-y-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Profile Setting</h3>
                        </div>
                        <div className="p-2">
                            {[
                                { id: 'update', label: 'Update Profile', icon: <Edit3 size={18} /> },
                                { id: 'message', label: 'Message', icon: <MessageSquare size={18} /> },
                                { id: 'recharge', label: 'Recharge', icon: <CreditCard size={18} /> },
                                { id: 'report', label: 'Report', icon: <FileText size={18} /> },
                                { id: 'password', label: 'Reset Password', icon: <Lock size={18} /> },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${activeTab === item.id
                                        ? 'bg-blue-50 text-blue-600 shadow-sm border-l-4 border-blue-600 pl-3'
                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                                        }`}
                                >
                                    {item.icon}
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Profile Detail</h3>
                            <ChevronRight size={16} className="text-slate-300" />
                        </div>
                        <div className="p-6 space-y-4">
                            {[
                                { label: 'Mikrotik', value: customer.mikrotik || 'N/A' },
                                { label: 'Status', value: <span className="bg-blue-500 text-white px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">Active</span> },
                                { label: 'Payment Status', value: <span className="bg-green-500 text-white px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">Paid</span> },
                                { label: 'Monthly Fee', value: `৳${customer.bill || 0}` },
                                { label: 'Balance', value: `৳${customer.balance || 0}` },
                                { label: 'Package', value: customer.package || 'N/A' },
                                { label: 'Auto Connection', value: <div className="w-8 h-4 bg-blue-500 rounded-full flex items-center justify-end px-0.5"><div className="w-3 h-3 bg-white rounded-full"></div></div> },
                                { label: 'Billing Date', value: customer.date || 'N/A' },
                            ].map((detail, i) => (
                                <div key={i} className="flex justify-between items-center text-xs">
                                    <span className="font-bold text-slate-500">{detail.label}</span>
                                    <span className="font-black text-slate-800">{detail.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: Tab Content (Update Profile Form) */}
                <div className="xl:col-span-3">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[600px]">
                        {activeTab === 'update' && (
                            <>
                                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                    <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Update Profile</h3>
                                </div>
                                <div className="p-8">
                                    <form onSubmit={handleUpdate} className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
                                        {/* Form Fields... */}
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Customer ID<span className="text-rose-500">*</span></label>
                                                <input type="text" value={formData.customerId || ''} onChange={e => setFormData({ ...formData, customerId: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Package<span className="text-rose-500">*</span></label>
                                                <select value={formData.package || ''} onChange={e => setFormData({ ...formData, package: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium">
                                                    <option value="">Select Package</option>
                                                    <option value="5 Mbps">5 Mbps</option>
                                                    <option value="10 Mbps">10 Mbps</option>
                                                    <option value="20 Mbps">20 Mbps</option>
                                                </select>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Monthly Fee<span className="text-rose-500">*</span></label>
                                                <div className="flex-1 relative">
                                                    <input type="number" value={formData.bill || ''} onChange={e => setFormData({ ...formData, bill: Number(e.target.value) })} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                                    <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Name<span className="text-rose-500">*</span></label>
                                                <input type="text" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">PPPoE Name<span className="text-rose-500">*</span></label>
                                                <input type="text" value={formData.pppoeName || formData.username || ''} onChange={e => setFormData({ ...formData, pppoeName: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Password<span className="text-rose-500">*</span></label>
                                                <div className="flex-1 relative">
                                                    <input type="text" value={formData.password || ''} onChange={e => setFormData({ ...formData, password: e.target.value })} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Mikrotik<span className="text-rose-500">*</span></label>
                                                <select value={formData.mikrotik || ''} onChange={e => setFormData({ ...formData, mikrotik: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium">
                                                    <option value="">Select Mikrotik</option>
                                                    {routers.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Mobile</label>
                                                <input type="text" value={formData.phone || ''} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Billing Cycle<span className="text-rose-500">*</span></label>
                                                <input type="date" value={formData.date || ''} onChange={e => setFormData({ ...formData, date: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Connection Date</label>
                                                <input type="date" value={formData.connectionDate?.split(' ')[0] || ''} onChange={e => setFormData({ ...formData, connectionDate: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Address</label>
                                                <textarea value={formData.address || ''} onChange={e => setFormData({ ...formData, address: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium h-20 resize-none"></textarea>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Email</label>
                                                <input type="email" value={formData.email || ''} onChange={e => setFormData({ ...formData, email: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium" />
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <label className="w-40 text-xs font-bold text-slate-500 text-right">Billing Type</label>
                                                <select value={formData.billingType || 'Prepaid'} onChange={e => setFormData({ ...formData, billingType: e.target.value })} className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium">
                                                    <option value="Prepaid">Prepaid</option>
                                                    <option value="Postpaid">Postpaid</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-2 flex justify-end pt-6">
                                            <button
                                                type="submit"
                                                disabled={saving}
                                                className="bg-[#22c55e] hover:bg-[#16a34a] text-white px-10 py-2.5 rounded-lg font-black text-sm transition-all shadow-lg active:scale-95 flex items-center gap-2"
                                            >
                                                {saving ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </>
                        )}

                        {activeTab === 'message' && (
                            <SMSPanel customer={customer} />
                        )}

                        {activeTab === 'recharge' && (
                            <div className="p-12 text-center text-slate-400 font-bold">Recharge functionality placeholder</div>
                        )}
                        {activeTab === 'report' && (
                            <div className="p-12 text-center text-slate-400 font-bold">Report functionality placeholder</div>
                        )}
                        {activeTab === 'password' && (
                            <div className="p-12 text-center text-slate-400 font-bold">Password Reset functionality placeholder</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const SMSPanel = ({ customer }) => {
    const [message, setMessage] = useState(`Dear ${customer.name}, your ISP bill for this month is ৳${customer.bill}. Please pay to avoid disconnection. Thank you.`);
    const [sending, setSending] = useState(false);

    const handleSend = async () => {
        if (!message) return alert('Please enter a message');
        try {
            setSending(true);
            const res = await sendClientSMS(customer._id, message);
            if (res.data.success) {
                alert('Message sent successfully!');
            } else {
                alert('Failed to send message: ' + (res.data.message || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error sending SMS:', error);
            alert('Error connecting to SMS service');
        } finally {
            setSending(false);
        }
    };

    const templates = [
        { label: 'Bill Reminder', text: `Dear ${customer.name}, your ISP bill for this month is ৳${customer.bill}. Please pay to avoid disconnection. Thank you.` },
        { label: 'Payment Received', text: `Dear ${customer.name}, we have received your payment of ৳${customer.bill}. Your account is now active. Thank you for staying with us.` },
        { label: 'Maintenance', text: `Dear customer, we will have emergency maintenance from 2AM to 5AM. Internet services may be interrupted. Sorry for the inconvenience.` },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Send SMS Notification</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                    <Phone size={14} /> {customer.phone || 'No phone number'}
                </div>
            </div>
            <div className="p-8 space-y-8">
                <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Select Template</label>
                    <div className="flex flex-wrap gap-2">
                        {templates.map((t, i) => (
                            <button
                                key={i}
                                onClick={() => setMessage(t.text)}
                                className="px-4 py-2 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-lg text-xs font-bold text-slate-600 transition-all border border-slate-100"
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message Content</label>
                    <div className="relative">
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full h-40 p-6 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium resize-none shadow-inner"
                            placeholder="Type your message here..."
                        ></textarea>
                        <div className="absolute bottom-4 right-4 text-[10px] font-black text-slate-400">
                            {message.length} characters | {Math.ceil(message.length / 160)} SMS
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleSend}
                        disabled={sending || !customer.phone}
                        className={`flex items-center gap-3 px-10 py-4 rounded-xl font-black text-sm shadow-xl transition-all active:scale-95 ${!customer.phone
                                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                            }`}
                    >
                        {sending ? <RefreshCw className="animate-spin" size={20} /> : <MessageSquare size={20} />}
                        {sending ? 'Sending...' : 'Send Message Now'}
                    </button>
                </div>

                {!customer.phone && (
                    <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-center gap-3 text-amber-700 text-xs font-bold">
                        <Info size={18} />
                        Please add a mobile number to this profile to enable SMS messaging.
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerProfile;

