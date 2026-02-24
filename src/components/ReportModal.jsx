import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Trash } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

const ReportModal = ({ isOpen, onClose, customer, transactions }) => {
    const printRef = useRef();
    const [printData, setPrintData] = useState(null);
    const [printMode, setPrintMode] = useState('customer'); // 'customer' or 'both'

    // Helper to safely format dates
    const formatDate = (dateString, time = false) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return 'N/A';
        return time
            ? date.toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
            : date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    };

    const handlePrintFn = useReactToPrint({
        contentRef: printRef,
        documentTitle: `Receipt-${customer?.customerId || 'Client'}`,
    });

    const triggerPrint = (trx, mode) => {
        setPrintData(trx);
        setPrintMode(mode);
        // Small delay to allow state update and render before printing
        setTimeout(() => {
            handlePrintFn();
        }, 100);
    };

    const handlePrintOfficeCustomer = (trx) => {
        console.log("Printing Office & Customer copy for", trx._id);
        triggerPrint(trx, 'both');
    };

    const handlePrintCustomer = (trx) => {
        console.log("Printing Customer copy for", trx._id);
        triggerPrint(trx, 'customer');
    };

    // Printable Receipt Component
    const ReceiptTemplate = ({ title }) => (
        <div className="p-8 border-b-2 border-dashed border-slate-300 mb-8 last:border-0 page-break-inside-avoid">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-black uppercase tracking-wider text-slate-800">Internet Service Provider</h1>
                <p className="text-sm text-slate-500 font-medium">Providing high speed internet since 2020</p>
                <div className="mt-2 text-xs text-slate-400 border py-1 px-3 rounded-full inline-block">{title} Copy</div>
            </div>

            <div className="flex justify-between items-start mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100">
                <div className="text-left space-y-1">
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Billed To</div>
                    <div className="font-bold text-slate-800 text-lg">{customer.name}</div>
                    <div className="text-sm text-slate-600">ID: {customer.customerId}</div>
                    <div className="text-sm text-slate-600">{customer.phone}</div>
                    <div className="text-xs text-slate-500 mt-1 max-w-[200px]">{customer.address || customer.zone}</div>
                </div>
                <div className="text-right space-y-1">
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Receipt Details</div>
                    <div className="font-bold text-slate-800">#{printData._id.slice(-6).toUpperCase()}</div>
                    <div className="text-sm text-slate-600">{formatDate(printData.createdAt, true)}</div>
                    <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded uppercase mt-1">{printData.type || 'Bill'}</div>
                </div>
            </div>

            <table className="w-full text-sm mb-6">
                <thead className="bg-slate-100 text-slate-500 font-bold uppercase text-xs">
                    <tr>
                        <th className="px-4 py-2 text-left rounded-l-md">Description</th>
                        <th className="px-4 py-2 text-right">Month</th>
                        <th className="px-4 py-2 text-right rounded-r-md">Amount</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    <tr>
                        <td className="px-4 py-3 font-medium text-slate-700">Internet Bill Payment ({customer.package})</td>
                        <td className="px-4 py-3 text-right text-slate-600">
                            {printData.months && printData.months.length > 0 ? printData.months.join(', ') : 'Monthly'}
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-slate-800">৳{printData.amount}</td>
                    </tr>
                    {printData.discount > 0 && (
                        <tr>
                            <td className="px-4 py-2 text-slate-500 text-xs italic">Discount</td>
                            <td className="px-4 py-2"></td>
                            <td className="px-4 py-2 text-right text-slate-500 font-medium">-৳{printData.discount}</td>
                        </tr>
                    )}
                </tbody>
                <tfoot className="border-t-2 border-slate-100">
                    <tr>
                        <td className="px-4 py-3 font-black text-slate-800 text-right uppercase" colSpan="2">Total Paid</td>
                        <td className="px-4 py-3 text-right font-black text-emerald-600 text-lg">৳{printData.amount - (printData.discount || 0)}</td>
                    </tr>
                </tfoot>
            </table>

            <div className="flex justify-between items-end mt-12 pt-8">
                <div className="text-center space-y-2">
                    <div className="w-32 h-px bg-slate-300"></div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Customer Signature</div>
                </div>
                <div className="text-center space-y-2">
                    <div className="font-dancing text-xl text-slate-600">Authorized</div>
                    <div className="w-32 h-px bg-slate-300"></div>
                    <div className="text-xs text-slate-400 font-bold uppercase">Authority Signature</div>
                </div>
            </div>

            <div className="text-center mt-8 text-[10px] text-slate-300 font-medium uppercase tracking-widest">
                System Generated Receipt • {new Date().toLocaleString()}
            </div>
        </div>
    );

    return (
        <AnimatePresence>
            {isOpen && customer && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-lg w-full max-w-6xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    >
                        <div className="px-6 py-4 flex justify-between items-center border-b border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800">
                                ID: {customer.customerId} Name: {customer.name} Report
                            </h3>
                            <button onClick={onClose} className="text-slate-400 hover:text-red-500 transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-slate-50">
                            <div className="space-y-4">
                                {/* Header Row */}
                                {transactions.length > 0 && (
                                    <div className="grid grid-cols-7 gap-4 text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 px-4">
                                        <div>Package</div>
                                        <div>Collected</div>
                                        <div>Amount</div>
                                        <div>Previous State</div>
                                        <div>Current State</div>
                                        <div>Note</div>
                                        <div>Action</div>
                                    </div>
                                )}

                                {transactions.length > 0 ? (
                                    transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((trx, idx) => (
                                        <div key={idx} className={`grid grid-cols-7 gap-4 p-4 rounded-md text-sm border border-slate-200 ${idx % 2 === 0 ? 'bg-slate-100/50' : 'bg-white'} hover:shadow-md transition-shadow`}>
                                            {/* Package Column */}
                                            <div className="space-y-1">
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Bandwith</span> <span className="font-bold text-slate-700">{customer.package}</span></div>
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Amount</span> <span className="font-bold text-slate-700">{trx.amount}</span></div>
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Type</span> <span className="font-bold text-slate-700 lowercase">{trx.type || 'bill'}</span></div>
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Medium</span> <span className="font-bold text-slate-700 lowercase">{trx.medium || 'cash'}</span></div>
                                            </div>

                                            {/* Collected Column */}
                                            <div className="space-y-1">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-500 font-medium">Collected</span>
                                                    <span className="font-bold text-slate-700">Admin</span> {/* Placeholder */}
                                                </div>
                                                <div className="flex flex-col mt-2">
                                                    <span className="text-slate-500 font-medium">Created At</span>
                                                    <span className="font-bold text-slate-700 text-xs">{formatDate(trx.createdAt, true)}</span>
                                                </div>
                                            </div>

                                            {/* Amount Column */}
                                            <div className="space-y-1">
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Discount</span> <span className="font-bold text-slate-700">{trx.discount || 0}</span></div>
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Due</span> <span className="font-bold text-slate-700">0</span> {/* Placeholder */}</div>
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium text-xs">Previous Balance</span> <span className="font-bold text-slate-700 text-xs">{Number(customer.balance || 0) - Number(trx.amount || 0)}</span> {/* Rough Estimate */}</div>
                                                <div className="flex justify-between"><span className="text-slate-500 font-medium">Current Balance</span> <span className="font-bold text-slate-700">{customer.balance || 0}</span> {/* Placeholder - shows current live balance */}</div>
                                            </div>

                                            {/* Previous State Column */}
                                            <div className="space-y-1">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-500 font-medium">Bill Date</span>
                                                    <span className="font-bold text-slate-700 text-xs">{formatDate(customer.date)} 09:53 pm</span> {/* Placeholder Date */}
                                                </div>
                                                <div className="flex flex-col mt-1">
                                                    <span className="text-slate-500 font-medium">Promise Date</span>
                                                    <span className="font-bold text-slate-700 text-xs">{formatDate(customer.date)} 09:53 pm</span> {/* Placeholder Date */}
                                                </div>
                                            </div>

                                            {/* Current State Column */}
                                            <div className="space-y-1">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-500 font-medium">Bill Date</span>
                                                    <span className="font-bold text-slate-700 text-xs">{formatDate(customer.date)} 09:53 pm</span>
                                                </div>
                                                <div className="flex flex-col mt-1">
                                                    <span className="text-slate-500 font-medium">Promise Date</span>
                                                    <span className="font-bold text-slate-700 text-xs">{formatDate(customer.date)} 09:53 pm</span>
                                                </div>
                                            </div>

                                            {/* Note Column */}
                                            <div className="font-bold text-slate-700">
                                                {trx.months && trx.months.length > 0 ? trx.months.join(', ') : 'Monthly Bill'}
                                            </div>

                                            {/* Action Column */}
                                            <div className="flex flex-col gap-2 items-start">
                                                <button onClick={() => handlePrintOfficeCustomer(trx)} className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-bold text-xs transition-colors">
                                                    <Printer size={14} /> Office&Customer
                                                </button>
                                                <button onClick={() => handlePrintCustomer(trx)} className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold text-xs transition-colors">
                                                    <Printer size={14} /> Customers
                                                </button>
                                                <button className="flex items-center gap-1 text-red-500 hover:text-red-700 font-bold text-xs transition-colors">
                                                    <Trash size={14} /> Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-10 text-slate-400 italic">No transactions found for this client.</div>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Hidden Print Container */}
                    <div style={{ display: "none" }}>
                        <div ref={printRef} className="print-container bg-white text-black p-8 max-w-[210mm] mx-auto">
                            {printData && (
                                <div className="space-y-8">
                                    {printMode === 'both' ? (
                                        <>
                                            <ReceiptTemplate title="Customer" />
                                            <div className="border-b-4 border-double border-slate-300 my-8 py-4 text-center text-xs text-slate-400 font-mono">CUT HERE</div>
                                            <ReceiptTemplate title="Office" />
                                        </>
                                    ) : (
                                        <ReceiptTemplate title="Customer" />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ReportModal;
