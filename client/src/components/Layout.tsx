import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wallet, PieChart, LogOut, User as UserIcon, Bell, ListOrdered, Tag } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const isActive = (path: string) => location.pathname === path;

    const navItems = [
        { path: '/', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/accounts', label: 'Accounts', icon: Wallet },
        { path: '/transactions', label: 'Transactions', icon: ListOrdered },
        { path: '/reports', label: 'Reports', icon: PieChart },
        { path: '/categories', label: 'Categories', icon: Tag },
    ];

    return (
        <div className="min-h-screen bg-brand-white">
            {/* Sidebar */}
            <aside className="w-72 bg-brand-dark flex flex-col hidden md:flex fixed left-0 top-0 bottom-0 z-50 shadow-2xl">
                <div className="p-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center shadow-lg shadow-brand-green/20">
                            <Wallet className="text-brand-white" size={24} />
                        </div>
                        <h1 className="text-2xl font-black text-brand-white tracking-tight">
                            VibeBudget
                        </h1>
                    </div>
                </div>

                <nav className="flex-1 px-6 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${isActive(item.path)
                                ? 'bg-brand-green text-brand-white shadow-lg shadow-brand-green/30'
                                : 'text-brand-beige hover:bg-white/5 hover:text-brand-white'
                                }`}
                        >
                            <item.icon size={22} className={isActive(item.path) ? 'text-brand-white' : 'text-brand-beige group-hover:text-brand-white'} />
                            <span className="font-bold tracking-wide">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-6 mt-auto">
                    <div className="bg-white/5 rounded-3xl p-6 border border-white/10 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-brand-beige rounded-2xl flex items-center justify-center text-brand-dark shadow-inner">
                                <UserIcon size={24} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-black text-brand-white truncate">{user?.name || 'User'}</p>
                                <p className="text-xs text-brand-beige/60 truncate">{user?.email}</p>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center justify-center gap-3 w-full py-4 bg-brand-red/10 text-brand-red hover:bg-brand-red hover:text-brand-white rounded-2xl transition-all duration-300 font-black tracking-wider text-sm outline-none"
                        >
                            <LogOut size={18} />
                            DISCONNECT
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="md:pl-72 flex flex-col min-h-screen transition-all duration-300">
                {/* Desktop Top Header */}
                <header className="hidden md:flex items-center justify-between px-10 py-6 sticky top-0 bg-brand-white/80 backdrop-blur-xl z-20">
                    <div>
                        <h2 className="text-xs font-black text-brand-dark/30 uppercase tracking-[0.3em]">Overview</h2>
                        <p className="text-lg font-black text-brand-dark">
                            {isActive('/') ? 'Financial Dashboard' : isActive('/accounts') ? 'My Accounts' : isActive('/transactions') ? 'Asset Ledger' : isActive('/categories') ? 'Category Management' : 'Reports & Analytics'}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-3 bg-brand-beige/30 text-brand-dark rounded-2xl hover:bg-brand-beige transition-colors">
                            <Bell size={20} />
                        </button>
                        <div className="w-10 h-10 bg-brand-dark rounded-2xl flex items-center justify-center text-brand-white font-black text-sm">
                            {user?.name?.[0] || 'U'}
                        </div>
                    </div>
                </header>

                {/* Mobile Header */}
                <header className="bg-brand-dark p-6 md:hidden flex items-center justify-between sticky top-0 z-30 shadow-xl">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
                            <Wallet className="text-brand-white" size={18} />
                        </div>
                        <span className="font-black text-brand-white tracking-tight">VibeBudget</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 text-brand-red bg-brand-red/10 rounded-xl"
                    >
                        <LogOut size={20} />
                    </button>
                </header>

                <main className="flex-1 p-6 md:p-10">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
