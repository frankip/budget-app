import { useEffect, useState } from 'react';
import { BadgeDollarSign, TrendingUp, TrendingDown, LayoutDashboard, Plus, Loader2 } from 'lucide-react';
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

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4'];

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
            setError('Failed to fetch dashboard data');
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
            <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-indigo-600" size={48} />
                <p className="text-gray-500 font-medium animate-pulse">Loading your financial overview...</p>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="h-[70vh] flex items-center justify-center">
                <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-red-100 dark:border-red-900/30">
                    <p className="text-red-600 font-bold mb-4">{error || 'Something went wrong'}</p>
                    <button onClick={() => window.location.reload()} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Try Again</button>
                </div>
            </div>
        );
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(value);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
                        <LayoutDashboard className="text-indigo-600" />
                        Financial Overview
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Here's what's happening with your money this month.</p>
                </div>
                <button
                    onClick={() => setIsTrxModalOpen(true)}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/30 hover:-translate-y-0.5 active:scale-95"
                >
                    <Plus size={20} />
                    New Transaction
                </button>
            </div>

            <TransactionModal
                isOpen={isTrxModalOpen}
                onClose={() => setIsTrxModalOpen(false)}
                onSuccess={fetchStats}
            />

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Balance */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-50 dark:bg-indigo-900/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
                    <div className="relative">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Total Balance</span>
                            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 rounded-2xl">
                                <BadgeDollarSign size={24} />
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-gray-900 dark:text-white">
                            {formatCurrency(stats.totalBalance)}
                        </h3>
                        <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                            Across {stats.accountCount} accounts
                        </p>
                    </div>
                </div>

                {/* Monthly Income */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 dark:bg-emerald-900/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
                    <div className="relative">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Monthly Income</span>
                            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 rounded-2xl">
                                <TrendingUp size={24} />
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-gray-900 dark:text-white">
                            {formatCurrency(stats.monthlyIncome)}
                        </h3>
                        <div className="mt-2 inline-flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
                            Active Month
                        </div>
                    </div>
                </div>

                {/* Monthly Expenses */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-50 dark:bg-rose-900/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
                    <div className="relative">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Monthly Expenses</span>
                            <div className="p-3 bg-rose-100 dark:bg-rose-900/40 text-rose-600 rounded-2xl">
                                <TrendingDown size={24} />
                            </div>
                        </div>
                        <h3 className="text-4xl font-black text-gray-900 dark:text-white">
                            {formatCurrency(stats.monthlyExpenses)}
                        </h3>
                        <div className="mt-2 inline-flex items-center text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-900/20 px-2 py-1 rounded-lg">
                            Current Period
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Spending & Income Trend */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Cash Flow Trend</h4>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.dailyTrend}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: any) => [formatCurrency(Number(value)), '']}
                                />
                                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                                <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorExpenses)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Allocation */}
                <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Expense Allocation</h4>
                    <div className="h-80 w-full">
                        {stats.categoryBreakdown.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={stats.categoryBreakdown}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={120}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {stats.categoryBreakdown.map((_entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value: any) => [formatCurrency(Number(value)), '']}
                                    />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                <p>No expense data available for this month</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
