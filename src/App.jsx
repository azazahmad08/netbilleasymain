import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Billing from './pages/Billing';
import Mikrotik from './pages/Mikrotik';
import Login from './pages/Login';

import Support from './pages/Support';

import Area from './pages/Area';

import MikrotikConfig from './pages/MikrotikConfig';
import CrossCustomer from './pages/CrossCustomer';
import CustomerProfile from './pages/CustomerProfile';
import Reports from './pages/Reports';
import Reseller from './pages/Reseller';
import Message from './pages/Message';
import { getCurrentUser } from './api';

// Placeholder for missing modules
const Placeholder = ({ title }) => (
    <div className="p-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">{title}</h2>
        <div className="bg-white p-20 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                {title.charAt(0)}
            </div>
            <p className="font-medium">{title} Module is under development</p>
        </div>
    </div>
);

function App() {
    const [isAuthenticated, setIsAuthenticated] = React.useState(true);
    const [user, setUser] = React.useState(null);

    const refreshBalance = React.useCallback(async () => {
        try {
            const res = await getCurrentUser();
            setUser(res.data);
        } catch (err) {
            console.error("Error refreshing balance:", err);
        }
    }, []);

    React.useEffect(() => {
        if (isAuthenticated) {
            refreshBalance();
            const interval = setInterval(refreshBalance, 10000);
            return () => clearInterval(interval);
        }
    }, [isAuthenticated, refreshBalance]);

    return (
        <Router>
            <div className="min-h-screen bg-[#f4f7f6] dark:bg-slate-950 dark:text-slate-200 transition-colors duration-300">
                {isAuthenticated && <Navbar />}
                <main className={`${isAuthenticated ? 'pl-64' : ''} transition-all duration-300`}>
                    <Routes>
                        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
                        <Route path="/" element={isAuthenticated ? <Dashboard user={user} /> : <Navigate to="/login" />} />
                        <Route path="/area" element={isAuthenticated ? <Area /> : <Navigate to="/login" />} />
                        <Route path="/olt" element={isAuthenticated ? <Placeholder title="OLT Configuration" /> : <Navigate to="/login" />} />
                        <Route path="/customers" element={isAuthenticated ? <Customers user={user} /> : <Navigate to="/login" />} />
                        <Route path="/customers/:type" element={isAuthenticated ? <Customers user={user} /> : <Navigate to="/login" />} />

                        <Route path="/report" element={isAuthenticated ? <Navigate to="/report/summary" /> : <Navigate to="/login" />} />
                        <Route path="/report/:type" element={isAuthenticated ? <Reports /> : <Navigate to="/login" />} />
                        <Route path="/staff" element={isAuthenticated ? <Placeholder title="Staff Management" /> : <Navigate to="/login" />} />
                        <Route path="/reseller" element={isAuthenticated ? <Reseller user={user} /> : <Navigate to="/login" />} />
                        <Route path="/message" element={isAuthenticated ? <Message /> : <Navigate to="/login" />} />
                        <Route path="/network" element={isAuthenticated ? <Placeholder title="Network Monitoring" /> : <Navigate to="/login" />} />
                        <Route path="/accounts" element={isAuthenticated ? <Billing /> : <Navigate to="/login" />} />
                        <Route path="/support" element={isAuthenticated ? <Navigate to="/support/tickets" /> : <Navigate to="/login" />} />
                        <Route path="/support/:type" element={isAuthenticated ? <Support user={user} /> : <Navigate to="/login" />} />
                        <Route path="/mikrotik" element={isAuthenticated ? <Mikrotik /> : <Navigate to="/login" />} />
                        <Route path="/mikrotik/config/:id" element={isAuthenticated ? <MikrotikConfig /> : <Navigate to="/login" />} />
                        <Route path="/mikrotik/cross/:id" element={isAuthenticated ? <CrossCustomer /> : <Navigate to="/login" />} />
                        <Route path="/customers/profile/:id" element={isAuthenticated ? <CustomerProfile /> : <Navigate to="/login" />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
