import React, { useState } from 'react';
import { Router, Lock, Phone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = ({ setIsAuthenticated }) => {
    const [phone, setPhone] = useState('01781805104');
    const [password, setPassword] = useState('NF123456');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (phone === '01781805104' && password === 'NF123456') {
            setIsAuthenticated(true);
            window.location.href = '/';
        } else {
            alert('Invalid credentials');
        }
    };

    return (
        <div className="fixed inset-0 bg-[#020617] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,#1e1b4b,#020617)] overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                <div className="glass-card p-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>

                    <div className="flex flex-col items-center mb-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 mb-6">
                            <Router className="text-white" size={32} />
                        </div>
                        <h1 className="text-3xl font-outfit font-bold text-white mb-2 tracking-tight">Net<span className="text-primary">Fee</span> Admin</h1>
                        <p className="text-slate-400 text-sm font-medium">ISP Management Solutions</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Phone size={12} /> Phone Number
                            </label>
                            <input
                                type="text"
                                className="input-glass w-full"
                                placeholder="01712xxxxxx"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Lock size={12} /> Password
                            </label>
                            <input
                                type="password"
                                className="input-glass w-full"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-3">
                            Sign In to Dashboard
                            <ArrowRight size={20} />
                        </button>
                    </form>

                    <p className="mt-8 text-center text-slate-500 text-xs">
                        Forgot password? Contact <span className="text-primary cursor-pointer hover:underline">Support</span>
                    </p>
                </div>

                <p className="text-center mt-6 text-slate-600 text-[10px] font-bold uppercase tracking-widest">
                    Version 4.0.2 Stable Release
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
