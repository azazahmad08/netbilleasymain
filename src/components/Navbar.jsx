import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Receipt,
    Router,
    Settings,
    LogOut,
    Bell,
    Search,
    ChevronRight,
    ChevronDown,
    MapPin,
    Globe,
    Zap,
    TrendingUp,
    Monitor,
    Menu,
    Circle,
    UserCircle,
    Activity,
    Wifi,
    Box,
    Sun,
    Moon,
    DollarSign,
    Headset,
    Smartphone,
    Ticket,
    RefreshCw
} from 'lucide-react';

import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const location = useLocation();
    const [expandedMenu, setExpandedMenu] = useState('Customers');
    const { theme, toggleTheme } = useTheme();

    const navItems = [
        { icon: <LayoutDashboard size={18} />, label: 'Dashboard', path: '/' },
        { icon: <MapPin size={18} />, label: 'Area', path: '/area' },
        { icon: <Router size={18} />, label: 'Mikrotik', path: '/mikrotik' },
        {
            icon: <Zap size={18} />,
            label: 'OLT Config',
            path: '/olt',
            hasSub: true,
            subItems: [
                { label: 'OLT List', path: '/olt' },
                { label: 'ONU List', path: '/olt/onu' }
            ]
        },
        {
            icon: <Users size={18} />,
            label: 'Customers',
            path: '/customers',
            hasSub: true,
            subItems: [
                { label: 'PPPoE', path: '/customers/pppoe', icon: <UserCircle size={14} /> },
                { label: 'Active PPPoE', path: '/customers/active-pppoe', icon: <Activity size={14} /> },
                { label: 'Static', path: '/customers/static', icon: <UserCircle size={14} /> },
                { label: 'Active Static', path: '/customers/active-static', icon: <Activity size={14} /> },
                { label: 'Other Customer', path: '/customers/other', icon: <Box size={14} /> },
            ]

        },
        {
            icon: <TrendingUp size={18} />,
            label: 'Report',
            path: '/report',
            hasSub: true,
            subItems: [
                { label: 'Collection', path: '/report/collection', icon: <TrendingUp size={14} /> },
                { label: 'Deposit', path: '/report/deposit', icon: <DollarSign size={14} /> },
                { label: 'Summary', path: '/report/summary', icon: <Users size={14} /> },
                { label: 'Recharge History', path: '/report/recharge-history', icon: <Receipt size={14} /> }
            ]
        },
        { icon: <Settings size={18} />, label: 'Staff', path: '/staff', hasSub: true },
        { icon: <Users size={18} />, label: 'Reseller', path: '/reseller', hasSub: true },
        { icon: <Bell size={18} />, label: 'Message', path: '/message' },
        {
            icon: <Headset size={18} />,
            label: 'Support',
            path: '/support',
            hasSub: true,
            subItems: [
                { label: 'Open Support Ticket', path: '/support/tickets', icon: <Ticket size={14} /> },
                { label: 'Support Numbers', path: '/support/numbers', icon: <Smartphone size={14} /> },
                { label: 'Package Change', path: '/support/package-change', icon: <RefreshCw size={14} /> }
            ]
        },
    ];

    const toggleMenu = (label) => {
        setExpandedMenu(expandedMenu === label ? null : label);
    };



    return (
        <nav className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 py-6 px-4 flex flex-col z-50 text-slate-600 dark:text-slate-400 shadow-sm overflow-hidden font-outfit transition-colors duration-300">
            <div className="flex flex-col items-center mb-10 px-2 text-center group">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-3 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
                    <Router size={24} />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-blue-600">
                    Rocket<span className="text-slate-800 dark:text-white">Signal</span>
                </h1>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">ISP Management System</p>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto custom-scrollbar pr-1 -mr-2">
                {navItems.map((item) => (
                    <div key={item.label} className="w-full">
                        {item.hasSub ? (
                            <div className="flex flex-col">
                                <button
                                    onClick={() => toggleMenu(item.label)}
                                    className={`
                    w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group
                    ${expandedMenu === item.label ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'}
                  `}
                                >
                                    <span className={`${expandedMenu === item.label ? 'text-blue-600' : 'text-slate-400'} transition-colors`}>{item.icon}</span>
                                    <span className={`text-sm font-semibold flex-1 text-left ${expandedMenu === item.label ? 'text-blue-600' : 'text-slate-600 dark:text-slate-400'}`}>{item.label}</span>
                                    {expandedMenu === item.label ? (
                                        <ChevronDown size={14} className="text-blue-600" />
                                    ) : (
                                        <ChevronRight size={14} className="opacity-40" />
                                    )}
                                </button>
                                {expandedMenu === item.label && item.subItems && (
                                    <div className="mt-1 ml-4 border-l-2 border-slate-100 dark:border-slate-800 space-y-1 py-1">
                                        {item.subItems.map((sub) => (
                                            <NavLink
                                                key={sub.path}
                                                to={sub.path}
                                                className={({ isActive }) => `
                          flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all
                          ${isActive
                                                        ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 translate-x-1'
                                                        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 hover:translate-x-1'}
                        `}
                                            >
                                                {sub.icon || <Circle size={6} className="fill-current" />}
                                                {sub.label}
                                            </NavLink>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group
                  ${isActive
                                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold'
                                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'}
                `}
                            >
                                <span className={`${location.pathname === item.path ? 'text-blue-600' : 'text-slate-400'} transition-colors`}>{item.icon}</span>
                                <span className="text-sm font-semibold">{item.label}</span>
                            </NavLink>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <button
                    onClick={toggleTheme}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all duration-200 group"
                >
                    {theme === 'light' ? (
                        <>
                            <Moon size={20} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                            <span className="font-bold text-xs uppercase tracking-wider">Dark Mode</span>
                        </>
                    ) : (
                        <>
                            <Sun size={20} className="text-amber-400 group-hover:text-amber-500 transition-colors" />
                            <span className="font-bold text-xs uppercase tracking-wider">Light Mode</span>
                        </>
                    )}
                </button>

                <div className="px-3 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-md">
                        AD
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">Administrator</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase truncate">Songeet</p>
                    </div>
                </div>
                <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-all duration-200 group">
                    <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-bold text-xs uppercase tracking-wider">Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;

