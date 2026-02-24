import React from 'react';
import { Bell, Moon, Sun, ChevronDown, Wallet } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = ({ user, title, subTitle }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md h-16 border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40 transition-colors duration-300 shadow-sm">
            <div className="flex items-center gap-4">
                <div>
                    <h1 className="text-lg font-black text-slate-800 dark:text-slate-100 tracking-tight leading-none">{title}</h1>
                    {subTitle && <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{subTitle}</p>}
                </div>
            </div>

            <div className="flex items-center gap-6">
                {/* Reseller Balance Display */}
                {user && (
                    <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-xl border border-blue-100 dark:border-blue-800/50">
                        <div className="p-1.5 bg-blue-600 rounded-lg text-white">
                            <Wallet size={14} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest leading-none">Balance</span>
                            <span className="text-sm font-black text-slate-800 dark:text-slate-100">৳{user.balance.toLocaleString()}</span>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-4 h-8 border-l border-slate-200 dark:border-slate-800 pl-6">
                    <div className="relative group cursor-pointer text-slate-400 hover:text-blue-600 transition-colors">
                        <Bell size={20} />
                        <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[8px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center border border-white dark:border-slate-900">3</span>
                    </div>

                    <button onClick={toggleTheme} className="text-slate-400 hover:text-amber-500 transition-colors">
                        {theme === 'dark' ? <Moon size={18} className="text-blue-400" /> : <Sun size={18} />}
                    </button>

                    <div className="flex items-center gap-3 cursor-pointer group pl-2">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-black text-slate-700 dark:text-slate-200 group-hover:text-blue-600 transition-colors">{user?.name || 'Admin'}</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{user?.role || 'Super Admin'}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-slate-200 border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden transition-transform group-hover:scale-105">
                            <img src={`https://ui-avatars.com/api/?name=${user?.name || 'A'}&background=0D8ABC&color=fff&bold=true`} alt="Avatar" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
