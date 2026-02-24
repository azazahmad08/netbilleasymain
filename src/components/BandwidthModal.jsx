/* eslint-disable react/prop-types */
import React, { useState, useEffect, useRef } from 'react';
import { X, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import { monitorTraffic } from '../api.js';

const BandwidthModal = ({ isOpen, onClose, customer }) => {
    const [trafficData, setTrafficData] = useState([]);
    const [currentSpeed, setCurrentSpeed] = useState({ upload: 0, download: 0 });
    const intervalRef = useRef(null);

    useEffect(() => {
        if (isOpen && customer) {
            // Initialize with empty data to show grid immediately
            setTrafficData(Array(30).fill({ name: '', upload: 0, download: 0 }));

            const fetchData = async () => {
                try {
                    // Try to determine the correct interface name
                    // For PPPoE users, it's often <username>
                    const username = customer.pppoeName || customer.username;
                    // MikroTik usually names PPPoE interfaces as <pppoe-username>
                    const interfaceName = `<pppoe-${username}>`;
                    const routerId = customer.mikrotik;

                    if (!routerId) return;

                    const response = await monitorTraffic(routerId, interfaceName);
                    const data = response.data;

                    if (data && !data.error) {
                        const upload = (parseInt(data['tx-bits-per-second']) || 0) / 1000; // kbps (approx)
                        const download = (parseInt(data['rx-bits-per-second']) || 0) / 1000; // kbps (approx)

                        setCurrentSpeed({ upload, download });

                        setTrafficData(prev => {
                            const newData = [...prev.slice(1), {
                                name: new Date().toLocaleTimeString(),
                                upload: parseFloat(upload.toFixed(2)),
                                download: parseFloat(download.toFixed(2))
                            }];
                            return newData;
                        });
                    }
                } catch (error) {
                    console.error("Traffic monitor error:", error);
                }
            };

            fetchData();
            intervalRef.current = setInterval(fetchData, 1000);
        } else {
            if (intervalRef.current) clearInterval(intervalRef.current);
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isOpen, customer]);

    if (!isOpen || !customer) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col"
            >
                <div className="flex justify-between items-center p-4 bg-white border-b border-gray-200">
                    <h3 className="text-xl font-normal text-gray-800">
                        {customer.name} Bandwidth
                    </h3>
                    <div className="flex items-center gap-2">
                        {/* Hamburger menu placeholder */}
                        <div className="p-2 cursor-pointer text-gray-600 hover:bg-gray-100 rounded">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded text-gray-500 transition-colors">
                            <X size={24} />
                        </button>
                    </div>
                </div>

                <div className="p-6 bg-white flex flex-col items-center">
                    <div className="h-[400px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={trafficData}
                                margin={{
                                    top: 20,
                                    right: 30,
                                    left: 20,
                                    bottom: 5,
                                }}
                                barGap={1}
                            >
                                <CartesianGrid stroke="#808080" vertical={false} strokeOpacity={0.5} />
                                <XAxis dataKey="name" hide />
                                <YAxis
                                    tick={{ fill: '#333' }}
                                    tickLine={{ stroke: '#333' }}
                                    axisLine={{ stroke: '#333' }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '0px', border: '1px solid #ccc', boxShadow: '2px 2px 5px rgba(0,0,0,0.1)' }}
                                    formatter={(value, name) => [`${value} kbps`, name]}
                                />
                                <Bar dataKey="upload" fill="#337ab7" barSize={3} name="Upload" isAnimationActive={true} animationDuration={500} />
                                <Bar dataKey="download" fill="#d9534f" barSize={3} name="Download" isAnimationActive={true} animationDuration={500} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Custom Legend at Bottom Center */}
                    <div className="flex justify-center items-center gap-6 mt-2 pb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#337ab7]"></div>
                            <span className="text-sm font-bold text-gray-700">Upload: {currentSpeed.upload.toFixed(2)} kbps</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#d9534f]"></div>
                            <span className="text-sm font-bold text-gray-700">Download: {currentSpeed.download.toFixed(2)} kbps</span>
                        </div>
                    </div>
                    <div className="w-full text-right text-[10px] text-gray-400 mt-1 pr-6">
                        CanvasJS.com
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default BandwidthModal;
