import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
    Ticket,
    Plus,
    MessageCircle,
    Clock,
    AlertCircle,
    CheckCircle2,
    Search,
    Filter,
    X,
    Headset,
    Smartphone,
    RefreshCw,
    Phone,
    User,
    Calendar,
    ChevronRight,
    ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTickets, createTicket, getClients } from '../api';

const Support = () => {
    const { type } = useParams();
    const [tickets, setTickets] = useState([]);
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [ticketRes, clientRes] = await Promise.all([getTickets(), getClients()]);
            setTickets(ticketRes.data);
            setClients(clientRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
            // Mock if fails
            setTickets([
                { _id: '1', subject: 'Internet slow', status: 'Open', priority: 'High', category: 'Speed', createdAt: new Date().toISOString(), clientId: { name: 'Rahat Khan' } },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const renderContent = () => {
        switch (type) {
            case 'tickets':
                return <TicketManagement tickets={tickets} clients={clients} fetchData={fetchData} />;
            case 'numbers':
                return <SupportNumbers />;
            case 'package-change':
                return <PackageChange clients={clients} />;
            default:
                return <TicketManagement tickets={tickets} clients={clients} fetchData={fetchData} />;
        }
    };

    return (
        <div className="min-h-screen bg-transparent">
            {renderContent()}
        </div>
    );
};

// --- Sub-components ---

const TicketManagement = ({ tickets, clients, fetchData }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isIdModalOpen, setIsIdModalOpen] = useState(false);
    const [newTicket, setNewTicket] = useState({
        clientId: '',
        subject: '',
        description: '',
        priority: 'Medium',
        category: 'Network'
    });

    const handleCreateTicket = async (e) => {
        e.preventDefault();
        try {
            await createTicket(newTicket);
            setIsIdModalOpen(false);
            fetchData();
            setNewTicket({
                clientId: '',
                subject: '',
                description: '',
                priority: 'Medium',
                category: 'Network'
            });
        } catch (error) {
            console.error('Error creating ticket:', error);
            alert('Failed to create ticket.');
        }
    };

    const filteredTickets = tickets.filter(t =>
        t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.clientId?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-outfit font-bold text-slate-800 dark:text-white mb-2">Support Tickets</h2>
                    <p className="text-slate-500 dark:text-slate-400">Handle customer complaints and technical issues.</p>
                </div>
                <button
                    onClick={() => setIsIdModalOpen(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} />
                    New Ticket
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search tickets..."
                        className="input-glass w-full pl-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-medium">
                    <Filter size={18} />
                    Filters
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTickets.map(ticket => (
                    <div key={ticket._id} className="glass-card p-6 group hover:translate-y-[-4px] transition-all duration-300 border-l-4 border-l-blue-600 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-sm hover:shadow-md">
                        <div className="flex justify-between items-start mb-4">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${ticket.priority === 'High' ? 'bg-rose-500/10 text-rose-500' :
                                ticket.priority === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                                    'bg-emerald-500/10 text-emerald-500'
                                }`}>
                                {ticket.priority} Priority
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                                #{ticket._id.substring(ticket._id.length - 6)}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
                            {ticket.subject}
                        </h3>
                        <p className="text-xs text-blue-600 font-bold mb-4 uppercase tracking-tight">{ticket.clientId?.name || 'Unknown Client'}</p>

                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                            <div className="flex items-center gap-1.5">
                                <Clock size={14} />
                                {new Date(ticket.createdAt).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <MessageCircle size={14} />
                                {ticket.comments?.length || 0}
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
                            <div className="flex items-center gap-2">
                                {ticket.status === 'Open' ? (
                                    <AlertCircle size={16} className="text-rose-500" />
                                ) : ticket.status === 'Resolved' ? (
                                    <CheckCircle2 size={16} className="text-emerald-500" />
                                ) : (
                                    <Clock size={16} className="text-amber-500" />
                                )}
                                <span className={`text-xs font-bold ${ticket.status === 'Open' ? 'text-rose-500' :
                                    ticket.status === 'Resolved' ? 'text-emerald-500' :
                                        'text-amber-500'
                                    }`}>
                                    {ticket.status}
                                </span>
                            </div>
                            <span className="text-[10px] px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold uppercase">
                                {ticket.category}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {isIdModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg p-8 space-y-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Create Support Ticket</h3>
                                <button onClick={() => setIsIdModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleCreateTicket} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Select Customer</label>
                                    <select
                                        required className="input-glass w-full bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                                        value={newTicket.clientId}
                                        onChange={e => setNewTicket({ ...newTicket, clientId: e.target.value })}
                                    >
                                        <option value="">Choose a customer...</option>
                                        {clients.map(client => (
                                            <option key={client._id} value={client._id}>{client.name} ({client.phone})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Subject</label>
                                    <input
                                        type="text" required className="input-glass w-full bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                                        placeholder="e.g. Internet connectivity issue"
                                        value={newTicket.subject}
                                        onChange={e => setNewTicket({ ...newTicket, subject: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Description</label>
                                    <textarea
                                        required className="input-glass w-full h-24 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                                        placeholder="Describe the issue in detail..."
                                        value={newTicket.description}
                                        onChange={e => setNewTicket({ ...newTicket, description: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Priority</label>
                                        <select
                                            className="input-glass w-full bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                                            value={newTicket.priority}
                                            onChange={e => setNewTicket({ ...newTicket, priority: e.target.value })}
                                        >
                                            <option value="Low">Low</option>
                                            <option value="Medium">Medium</option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Category</label>
                                        <select
                                            className="input-glass w-full bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                                            value={newTicket.category}
                                            onChange={e => setNewTicket({ ...newTicket, category: e.target.value })}
                                        >
                                            <option value="Network">Network</option>
                                            <option value="Speed">Speed</option>
                                            <option value="Billing">Billing</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="btn-primary w-full py-4 mt-4 font-bold text-lg shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
                                    Submit Ticket
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const SupportNumbers = () => {
    const numbers = [
        { name: 'Technical Support', phone: '+880 1700 000001', available: '24/7', icon: <Phone className="text-blue-500" /> },
        { name: 'Billing Dept', phone: '+880 1700 000002', available: '9 AM - 6 PM', icon: <Phone className="text-emerald-500" /> },
        { name: 'Sales & Inquiries', phone: '+880 1700 000003', available: '10 AM - 10 PM', icon: <Phone className="text-amber-500" /> },
        { name: 'Complain Box', phone: '+880 1700 000004', available: '24/7', icon: <Phone className="text-rose-500" /> },
    ];

    return (
        <div className="p-8 space-y-8">
            <div>
                <h2 className="text-3xl font-outfit font-bold text-slate-800 dark:text-white mb-2">Support Numbers</h2>
                <p className="text-slate-500 dark:text-slate-400">Direct contact numbers for various departments.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {numbers.map((item, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                            {item.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{item.name}</h3>
                        <p className="text-xl font-bold text-blue-600 mb-4">{item.phone}</p>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                            <Clock size={12} />
                            Available: {item.available}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PackageChange = ({ clients }) => {
    return (
        <div className="p-8 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-outfit font-bold text-slate-800 dark:text-white mb-2">Package Change Requests</h2>
                    <p className="text-slate-500 dark:text-slate-400">Manage and process customer plan upgrade/downgrade requests.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        Pending
                    </button>
                    <button className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800">
                        History
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                        <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Current Plan</th>
                            <th className="px-6 py-4">Requested Plan</th>
                            <th className="px-6 py-4">Request Date</th>
                            <th className="px-6 py-4 text-center">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                        {clients.slice(0, 5).map((client, i) => (
                            <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs font-bold">
                                            {client.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800 dark:text-white">{client.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400">{client.username || 'user-123'}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-bold text-slate-500">10 Mbps</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                                        <ArrowUpRight size={14} />
                                        20 Mbps
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-slate-400 font-bold">
                                    {new Date().toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span className="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 text-amber-600 rounded-full text-[9px] font-black uppercase border border-amber-100 dark:border-amber-800">Pending</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-blue-600 hover:text-blue-700 text-xs font-black uppercase tracking-widest flex items-center gap-1 ml-auto">
                                        Process <ChevronRight size={14} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Support;
