import React, { useState, useEffect } from 'react';
import {
    MessageSquare, Send, Users, Smartphone, RefreshCw,
    CheckCircle2, AlertCircle, Info, Database, Wallet
} from 'lucide-react';
import { getClients, sendManualSMS, getSMSBalance } from '../api';

const Message = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [balance, setBalance] = useState(null);
    const [activeTab, setActiveTab] = useState('bulk'); // 'bulk', 'manual'

    // Form states
    const [manualNumber, setManualNumber] = useState('');
    const [manualMsg, setManualMsg] = useState('');
    const [bulkMsg, setBulkMsg] = useState('Dear customer, your ISP bill for this month is due. Please pay to avoid disconnection. Thank you.');
    const [targetGroup, setTargetGroup] = useState('all'); // 'all', 'due'

    useEffect(() => {
        fetchData();
        checkBalance();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await getClients();
            setClients(res.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching clients:', error);
            setLoading(false);
        }
    };

    const checkBalance = async () => {
        try {
            const res = await getSMSBalance();
            setBalance(res.data);
        } catch (error) {
            console.error('Error checking balance:', error);
        }
    };

    const handleSendManual = async (e) => {
        e.preventDefault();
        if (!manualNumber || !manualMsg) return alert('Please fill all fields');
        try {
            setSending(true);
            const res = await sendManualSMS(manualNumber, manualMsg);
            if (res.data.success) {
                alert('Message sent successfully!');
                setManualMsg('');
            } else {
                alert('Failed: ' + (res.data.message || 'Error'));
            }
        } catch (error) {
            alert('Error connecting to SMS service');
        } finally {
            setSending(false);
        }
    };

    const handleSendBulk = async () => {
        const targets = clients.filter(c => {
            if (targetGroup === 'due') return Number(c.balance) > 0;
            return true;
        }).filter(c => c.phone && c.phone.length >= 10);

        if (targets.length === 0) return alert('No valid targets found with phone numbers');
        if (!window.confirm(`Are you sure you want to send this message to ${targets.length} customers?`)) return;

        try {
            setSending(true);
            const messages = targets.map(c => ({
                to: c.phone,
                message: bulkMsg
            }));

            const res = await sendBulkSMS(messages);
            if (res.data.success) {
                alert(`Bulk sending complete! Sent to ${targets.length} customers.`);
            } else {
                alert('Bulk sending failure: ' + (res.data.message || 'Error from provider'));
            }
        } catch (error) {
            alert('Error during bulk sending');
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">SMS Messaging</h2>
                    <p className="text-slate-500 font-medium">Send notifications and reminders to your customers</p>
                </div>
                <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                        <Wallet size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Credit Balance</p>
                        <p className="text-xl font-black text-blue-600">৳{balance?.balance || '0.00'}</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 border-b border-slate-200">
                <button
                    onClick={() => setActiveTab('bulk')}
                    className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${activeTab === 'bulk' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                >
                    Bulk SMS
                </button>
                <button
                    onClick={() => setActiveTab('manual')}
                    className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${activeTab === 'manual' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                >
                    Quick Manual SMS
                </button>
            </div>

            {activeTab === 'bulk' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
                            <div className="space-y-3">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message Content</label>
                                <textarea
                                    value={bulkMsg}
                                    onChange={(e) => setBulkMsg(e.target.value)}
                                    className="w-full h-40 p-6 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium resize-none shadow-inner"
                                    placeholder="Type your bulk message..."
                                ></textarea>
                                <div className="flex justify-between text-[10px] font-black text-slate-400">
                                    <span>{bulkMsg.length} characters</span>
                                    <span>{Math.ceil(bulkMsg.length / 160)} SMS Credits</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div
                                    onClick={() => setTargetGroup('all')}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${targetGroup === 'all' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <Users className={targetGroup === 'all' ? 'text-blue-600' : 'text-slate-400'} size={20} />
                                        <div className="text-left">
                                            <p className="text-xs font-black text-slate-800">All Customers</p>
                                            <p className="text-[10px] font-medium text-slate-500">{clients.length} total</p>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    onClick={() => setTargetGroup('due')}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${targetGroup === 'due' ? 'border-rose-600 bg-rose-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <AlertCircle className={targetGroup === 'due' ? 'text-rose-600' : 'text-slate-400'} size={20} />
                                        <div className="text-left">
                                            <p className="text-xs font-black text-slate-800">Due Customers</p>
                                            <p className="text-[10px] font-medium text-slate-500">{clients.filter(c => Number(c.balance) > 0).length} found</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleSendBulk}
                                disabled={sending || loading}
                                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-sm shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 disabled:bg-slate-200 disabled:shadow-none"
                            >
                                {sending ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
                                {sending ? 'Sending Bulk SMS...' : `Send to ${targetGroup === 'all' ? clients.length : clients.filter(c => Number(c.balance) > 0).length} Customers`}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Guidelines</h3>
                            <ul className="space-y-3">
                                <li className="flex gap-3 text-xs font-medium text-slate-500">
                                    <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0" />
                                    160 characters equals 1 SMS credit.
                                </li>
                                <li className="flex gap-3 text-xs font-medium text-slate-500">
                                    <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0" />
                                    Numbers should be in 01XXXXXXXXX format.
                                </li>
                                <li className="flex gap-3 text-xs font-medium text-slate-500">
                                    <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0" />
                                    Avoid sending too many messages at once to prevent blocking.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'manual' && (
                <div className="max-w-2xl bg-white rounded-2xl shadow-sm border border-slate-200 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <form onSubmit={handleSendManual} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Mobile Number</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={manualNumber}
                                    onChange={(e) => setManualNumber(e.target.value)}
                                    placeholder="e.g. 01712345678"
                                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-bold text-slate-800"
                                />
                                <Smartphone className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message</label>
                            <textarea
                                value={manualMsg}
                                onChange={(e) => setManualMsg(e.target.value)}
                                className="w-full h-40 p-6 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-sm font-medium resize-none shadow-inner"
                                placeholder="Type your message here..."
                            ></textarea>
                            <div className="text-[10px] font-black text-slate-400 text-right">
                                {manualMsg.length} characters
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={sending}
                            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-sm shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 disabled:bg-slate-200"
                        >
                            {sending ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
                            {sending ? 'Sending...' : 'Send Manual SMS'}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Message;
