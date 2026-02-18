import { useEffect, useState } from 'react';
import { BadgeDollarSign, TrendingDown, Plus, ArrowUpRight, ArrowDownRight, Wallet, PieChart as PieIcon } from 'lucide-react';
import api from '../api/axios';
import {
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import TransactionModal from '../components/TransactionModal';

interface DashboardStats {
    totalBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    accountCount: number;
    categoryBreakdown: { name: string; value: number }[];
    dailyTrend: { date: string; expenses: number; income: number }[];
}

const COLORS = ['#040F0F', '#2B9720', '#EF3E36', '#E7DECD', '#6366f1', '#8b5cf6'];

export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isTrxModalOpen, setIsTrxModalOpen] = useState(false);

    const fetchStats = async () => {
        try {
            const response = await api.get('/reports/dashboard');
            setStats(response.data);
        } catch (err: any) {
            setError('Failed to refresh dashboard');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-6">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-dark/10 border-t-brand-green rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Wallet size={20} className="text-brand-dark" />
                    </div>
                </div>
                <p className="text-brand-dark font-black tracking-widest text-xs uppercase animate-pulse">Syncing Treasury...</p>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="h-[60vh] flex items-center justify-center">
                <div className="text-center p-12 bg-white rounded-[2.5rem] shadow-2xl border border-brand-red/20 max-w-sm">
                    <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto mb-6">
                        <TrendingDown size={32} />
                    </div>
                    <p className="text-brand-dark font-black mb-6">{error || 'Connection interupted'}</p>
                    <button onClick={() => window.location.reload()} className="w-full py-4 bg-brand-dark text-brand-white rounded-2xl font-black text-sm tracking-widest hover:bg-brand-dark/90 transition-all">RETRY SESSION</button>
                </div>
            </div>
        );
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(value);
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-5xl font-black text-brand-dark tracking-tighter">
                        Assets & Cash
                    </h1>
                    <p className="text-brand-dark/40 font-bold mt-2 tracking-tight">Real-time financial status for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </div>
                <button
                    onClick={() => setIsTrxModalOpen(true)}
                    className="flex items-center gap-3 bg-brand-dark text-brand-white px-8 py-5 rounded-2xl font-black text-sm tracking-widest transition-all shadow-2xl shadow-brand-dark/20 hover:-translate-y-1 active:scale-95 border-2 border-brand-dark hover:bg-transparent hover:text-brand-dark"
                >
                    <Plus size={20} />
                    NEW ENTRY
                </button>
            </header>

            <TransactionModal
                isOpen={isTrxModalOpen}
                onClose={() => setIsTrxModalOpen(false)}
                onSuccess={fetchStats}
            />

            {/* Premium Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Total Balance */}
                <div className="bg-brand-dark p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-brand-green/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-brand-green/20 transition-all duration-700" />
                    <div className="relative z-10">
                        <div className="flex justify-between items-center mb-10">
                            <span className="text-[0.6rem] font-black text-brand-beige uppercase tracking-[0.4em]">Net Liquidity</span>
                            <div className="p-3 bg-white/10 text-brand-green rounded-2xl backdrop-blur-md">
                                <BadgeDollarSign size={20} />
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-brand-white tracking-tighter mb-4">
                            {formatCurrency(stats.totalBalance)}
                        </h3>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                            <p className="text-[0.6rem] font-black text-brand-beige uppercase tracking-widest leading-none">Healthy Reserves</p>
                        </div>
                    </div>
                </div>

                {/* Monthly Income */}
                <div className="bg-brand-beige/30 p-10 rounded-3xl border-2 border-brand-beige/50 relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-center mb-10">
                            <span className="text-[0.6rem] font-black text-brand-dark/40 uppercase tracking-[0.4em]">Inflow</span>
                            <div className="p-3 bg-brand-green/10 text-brand-green rounded-2xl">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-brand-dark tracking-tighter mb-4">
                            {formatCurrency(stats.monthlyIncome)}
                        </h3>
                        <p className="text-[0.6rem] font-black text-brand-green uppercase tracking-widest">+5.2% from last month</p>
                    </div>
                </div>

                {/* Monthly Expenses */}
                <div className="bg-brand-beige/30 p-10 rounded-3xl border-2 border-brand-beige/50 relative overflow-hidden group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-center mb-10">
                            <span className="text-[0.6rem] font-black text-brand-dark/40 uppercase tracking-[0.4em]">Outflow</span>
                            <div className="p-3 bg-brand-red/10 text-brand-red rounded-2xl">
                                <ArrowDownRight size={20} />
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-brand-dark tracking-tighter mb-4">
                            {formatCurrency(stats.monthlyExpenses)}
                        </h3>
                        <p className="text-[0.6rem] font-black text-brand-red uppercase tracking-widest">-2.1% from target</p>
                    </div>
                </div>
            </div>

            {/* Modern Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                {/* Cash Flow Trend */}
                <div className="lg:col-span-3 bg-white p-12 rounded-3xl shadow-xl border border-brand-beige/30 relative overflow-hidden">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h4 className="text-2xl font-black text-brand-dark tracking-tight">Performance</h4>
                            <p className="text-brand-dark/30 text-xs font-bold mt-1 uppercase tracking-widest">Daily liquidity movement</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-brand-green" />
                                <span className="text-[0.6rem] font-black text-brand-dark/40 uppercase tracking-widest">Revenue</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-brand-red" />
                                <span className="text-[0.6rem] font-black text-brand-dark/40 uppercase tracking-widest">Burn</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-[22rem] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.dailyTrend}>
                                <defs>
                                    <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2B9720" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#2B9720" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#EF3E36" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#EF3E36" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7DECD" strokeOpacity={0.3} />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#040F0F', fontSize: 10, fontWeight: 900, opacity: 0.3 }}
                                    dy={15}
                                />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(4,15,15,0.1)', background: '#FBFAF8', padding: '16px' }}
                                    formatter={(value: any) => [formatCurrency(Number(value)), '']}
                                    labelStyle={{ fontWeight: 900, fontSize: '12px', marginBottom: '8px', color: '#040F0F' }}
                                />
                                <Area type="monotone" dataKey="income" stroke="#2B9720" strokeWidth={5} fillOpacity={1} fill="url(#colorInc)" />
                                <Area type="monotone" dataKey="expenses" stroke="#EF3E36" strokeWidth={5} fillOpacity={1} fill="url(#colorExp)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Allocation */}
                <div className="lg:col-span-2 bg-white p-12 rounded-3xl shadow-xl border border-brand-beige/30 flex flex-col items-center">
                    <h4 className="text-2xl font-black text-brand-dark tracking-tight self-start mb-2">Structure</h4>
                    <p className="text-brand-dark/30 text-xs font-bold mb-10 uppercase tracking-widest self-start">Expense distribution</p>

                    <div className="h-full w-full min-h-[18rem]">
                        {stats.categoryBreakdown.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={stats.categoryBreakdown}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={110}
                                        paddingAngle={8}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {stats.categoryBreakdown.map((_entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(4,15,15,0.1)', background: '#FBFAF8' }}
                                        formatter={(value: any) => [formatCurrency(Number(value)), '']}
                                    />
                                    <Legend
                                        iconType="circle"
                                        verticalAlign="bottom"
                                        iconSize={10}
                                        formatter={(value) => <span className="text-[0.6rem] font-black text-brand-dark/40 uppercase tracking-wider ml-2">{value}</span>}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-brand-dark/20 py-20">
                                <div className="p-6 bg-brand-beige/20 rounded-full mb-4">
                                    <PieIcon size={40} />
                                </div>
                                <p className="text-xs font-black uppercase tracking-widest">Awaiting Transactions</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Placeholder for Recent Activity */}
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-brand-beige/30">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h4 className="text-2xl font-black text-brand-dark tracking-tight">Activity</h4>
                        <p className="text-brand-dark/30 text-xs font-bold mt-1 uppercase tracking-widest">Real-time ledger updates</p>
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    <p className="text-brand-dark/20 font-black text-sm uppercase tracking-[0.3em] text-center py-10 border-4 border-dashed border-brand-beige/20 rounded-[2.5rem]">
                        Sync with Ledger page for full history
                    </p>
                </div>
            </div>
        </div>
    );
}
