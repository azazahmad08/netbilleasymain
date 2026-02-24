import React, { useState, useEffect } from 'react';
import {
    MapPin,
    Search,
    RefreshCw,
    PlusCircle,
    List,
    MoreHorizontal,
    X,
    MessageSquare,
    ChevronRight,
    Map
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAreas, createArea, createSubArea } from '../api';

const Area = () => {
    const [areas, setAreas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAreaModalOpen, setIsAreaModalOpen] = useState(false);
    const [isSubAreaModalOpen, setIsSubAreaModalOpen] = useState(false);
    const [selectedArea, setSelectedArea] = useState(null);

    const [newArea, setNewArea] = useState({ name: '', remarks: '' });
    const [newSubArea, setNewSubArea] = useState({ name: '', remarks: '' });

    useEffect(() => {
        fetchAreas();
    }, []);

    const fetchAreas = async () => {
        try {
            setLoading(true);
            const response = await getAreas();
            setAreas(response.data);
        } catch (error) {
            console.error('Error fetching areas:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddArea = async (e) => {
        e.preventDefault();
        try {
            await createArea(newArea);
            setIsAreaModalOpen(false);
            setNewArea({ name: '', remarks: '' });
            fetchAreas();
        } catch (error) {
            console.error('Error adding area:', error);
        }
    };

    const handleAddSubArea = async (e) => {
        e.preventDefault();
        try {
            await createSubArea(selectedArea._id, newSubArea);
            setIsSubAreaModalOpen(false);
            setNewSubArea({ name: '', remarks: '' });
            fetchAreas();
        } catch (error) {
            console.error('Error adding sub-area:', error);
        }
    };

    const filteredAreas = areas.filter(a =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-0 min-h-screen bg-[#F0F2F5]">
            {/* Blue Header Section based on screenshot */}
            <div className="bg-[#2196F3] p-4 text-white shadow-md flex justify-between items-center">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                    Area
                </h2>
                <div className="flex items-center gap-2">
                    <button onClick={fetchAreas} className="p-2 rounded-lg hover:bg-white/20 transition-all">
                        <RefreshCw size={20} />
                    </button>
                    <button
                        onClick={() => setIsAreaModalOpen(true)}
                        className="p-2 rounded-lg hover:bg-white/20 transition-all"
                    >
                        <PlusCircle size={24} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white/20 transition-all">
                        <List size={20} />
                    </button>
                </div>
            </div>

            <div className="p-6 space-y-4">
                {/* Stats & Search Bar */}
                <div className="bg-[#2196F3] rounded-md p-2 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
                    <div className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-md border border-white/20">
                        <div className="p-1 rounded bg-white/20">
                            <SettingsIcon size={14} className="text-white" />
                        </div>
                        <span className="text-white text-sm font-bold">Total Data:</span>
                        <span className="text-white text-sm font-bold bg-white/20 px-3 py-0.5 rounded-full">{areas.length}</span>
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

                {/* Table Section */}
                <div className="bg-white rounded-md shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-slate-500 text-sm font-bold border-b border-slate-100">
                                    <th className="px-6 py-4 w-16"># <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Area <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Sub Area <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4">Remarks <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                    <th className="px-6 py-4 text-right">Action <ArrowUpDownIcon size={12} className="inline ml-1 opacity-40" /></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredAreas.map((area, index) => (
                                    <tr key={area._id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-bold text-slate-600">{index + 1}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-700">{area.name}</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => {
                                                    setSelectedArea(area);
                                                    setIsSubAreaModalOpen(true);
                                                }}
                                                className="bg-[#009688] text-white px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 hover:bg-[#00796B] transition-all"
                                            >
                                                Sub Area {area.subAreas?.length || 0} <ChevronRight size={14} />
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-500">{area.remarks || '---'}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-blue-500 hover:text-blue-700 p-1">
                                                <MoreHorizontal size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredAreas.length === 0 && !loading && (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-20 text-center text-slate-400 font-medium">
                                            No data available in table
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal for New Area */}
            <AnimatePresence>
                {isAreaModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full max-w-md rounded-lg shadow-2xl overflow-hidden"
                        >
                            <div className="bg-[#2196F3] p-4 text-white flex justify-between items-center">
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <MapPin size={20} /> Add New Area
                                </h3>
                                <button onClick={() => setIsAreaModalOpen(false)} className="hover:bg-white/20 p-1 rounded">
                                    <X size={20} />
                                </button>
                            </div>
                            <form onSubmit={handleAddArea} className="p-6 space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-bold text-slate-600">Area Name</label>
                                    <input
                                        type="text" required
                                        className="w-full border border-slate-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Enter area name (e.g. Uttara)"
                                        value={newArea.name}
                                        onChange={e => setNewArea({ ...newArea, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-bold text-slate-600">Remarks</label>
                                    <textarea
                                        className="w-full border border-slate-200 rounded-md px-4 py-2 h-24 focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Optional remarks"
                                        value={newArea.remarks}
                                        onChange={e => setNewArea({ ...newArea, remarks: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="w-full bg-[#2196F3] text-white py-3 rounded-md font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-200">
                                    Save Area
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Modal for New Sub-Area */}
            <AnimatePresence>
                {isSubAreaModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full max-w-md rounded-lg shadow-2xl overflow-hidden"
                        >
                            <div className="bg-[#009688] p-4 text-white flex justify-between items-center">
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <Map size={20} /> Add Sub Area for {selectedArea?.name}
                                </h3>
                                <button onClick={() => setIsSubAreaModalOpen(false)} className="hover:bg-white/20 p-1 rounded">
                                    <X size={20} />
                                </button>
                            </div>
                            <form onSubmit={handleAddSubArea} className="p-6 space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-bold text-slate-600">Sub Area Name</label>
                                    <input
                                        type="text" required
                                        className="w-full border border-slate-200 rounded-md px-4 py-2 focus:ring-2 focus:ring-[#009688] outline-none"
                                        placeholder="Enter sub-area name (e.g. Sector 4)"
                                        value={newSubArea.name}
                                        onChange={e => setNewSubArea({ ...newSubArea, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-bold text-slate-600">Remarks</label>
                                    <textarea
                                        className="w-full border border-slate-200 rounded-md px-4 py-2 h-24 focus:ring-2 focus:ring-[#009688] outline-none"
                                        placeholder="Optional remarks"
                                        value={newSubArea.remarks}
                                        onChange={e => setNewSubArea({ ...newSubArea, remarks: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="w-full bg-[#009688] text-white py-3 rounded-md font-bold hover:bg-[#00796B] transition-all shadow-lg shadow-[#009688]/20">
                                    Save Sub Area
                                </button>

                                <div className="pt-4 border-t border-slate-100">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Existing Sub Areas</h4>
                                    <div className="space-y-2 max-h-40 overflow-y-auto">
                                        {selectedArea?.subAreas?.map(sub => (
                                            <div key={sub._id} className="bg-slate-50 p-2 rounded-md border border-slate-100 flex justify-between items-center text-sm text-slate-700">
                                                {sub.name}
                                                <span className="text-[10px] text-slate-400">{sub.remarks}</span>
                                            </div>
                                        ))}
                                        {(!selectedArea?.subAreas || selectedArea.subAreas.length === 0) && (
                                            <p className="text-xs text-slate-400 italic text-center py-2">No sub areas yet</p>
                                        )}
                                    </div>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Internal Icons for matching screenshot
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

export default Area;
