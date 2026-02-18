import { useEffect, useState } from 'react';
import { Wallet, Plus, Loader2, CreditCard, Smartphone, Banknote, MoreVertical } from 'lucide-react';
import api from '../api/axios';

interface Account {
    id: string;
    name: string;
    type: 'BANK' | 'MOBILE_MONEY' | 'CASH' | 'OTHER';
    balance: number;
    isBank: boolean;
    _count?: {
        transactions: number;
    };
}

export default function Accounts() {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState<'BANK' | 'MOBILE_MONEY' | 'CASH' | 'OTHER'>('BANK');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchAccounts();
    }, []);

    const fetchAccounts = async () => {
        try {
            const response = await api.get('/accounts');
            setAccounts(response.data);
        } catch (error) {
            console.error('Failed to fetch accounts', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.post('/accounts', {
                name,
                type,
                isBank: type === 'BANK'
            });
            setName('');
            setType('BANK');
            setIsModalOpen(false);
            fetchAccounts();
        } catch (error) {
            console.error('Failed to create account', error);
        } finally {
            setSaving(false);
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'BANK': return <CreditCard size={24} />;
            case 'MOBILE_MONEY': return <Smartphone size={24} />;
            case 'CASH': return <Banknote size={24} />;
            default: return <Wallet size={24} />;
        }
    };

    const getBgColor = (type: string) => {
        switch (type) {
            case 'BANK': return 'bg-blue-600';
            case 'MOBILE_MONEY': return 'bg-emerald-600';
            case 'CASH': return 'bg-amber-600';
            default: return 'bg-indigo-600';
        }
    };

    if (loading) {
        return (
            <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-indigo-600" size={48} />
                <p className="text-gray-500 font-medium">Loading your accounts...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
                        <Wallet className="text-indigo-600" />
                        My Accounts
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your banks, wallets, and cash.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/30 hover:-translate-y-0.5 active:scale-95"
                >
                    <Plus size={20} />
                    Add Account
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts.map((account) => (
                    <div key={account.id} className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 group hover:shadow-xl transition-all duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 ${getBgColor(account.type)} text-white rounded-2xl shadow-lg ring-4 ring-white dark:ring-gray-700`}>
                                {getIcon(account.type)}
                            </div>
                            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{account.name}</h4>
                        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">{account.type.replace('_', ' ')}</p>

                        <div className="mt-6 pt-6 border-t border-gray-50 dark:border-gray-700/50 flex justify-between items-end">
                            <div>
                                <p className="text-sm font-medium text-gray-400 dark:text-gray-500">Balance</p>
                                <p className="text-2xl font-black text-gray-900 dark:text-white">
                                    {new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(account.balance)}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-1 rounded-lg">
                                    {account._count?.transactions || 0} Trx
                                </p>
                            </div>
                        </div>
                    </div>
                ))}

                {accounts.length === 0 && (
                    <div className="col-span-full py-20 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center text-center">
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-md mb-4">
                            <Wallet size={40} className="text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">No accounts yet</h3>
                        <p className="text-gray-500 max-w-xs mt-2">Create your first account to start tracking your transactions.</p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="mt-6 font-bold text-indigo-600 hover:text-indigo-700"
                        >
                            + Add Account Now
                        </button>
                    </div>
                )}
            </div>

            {/* Create Account Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-white dark:bg-gray-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-8">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">New Account</h3>
                            <form onSubmit={handleCreateAccount} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Account Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-600 rounded-2xl outline-none transition-all text-gray-900 dark:text-white"
                                        placeholder="e.g. KCB Bank, M-Pesa, Cash"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Account Type</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            { id: 'BANK', label: 'Bank', icon: <CreditCard size={18} /> },
                                            { id: 'MOBILE_MONEY', label: 'Mobile', icon: <Smartphone size={18} /> },
                                            { id: 'CASH', label: 'Cash', icon: <Banknote size={18} /> },
                                            { id: 'OTHER', label: 'Other', icon: <Wallet size={18} /> },
                                        ].map((item) => (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setType(item.id as any)}
                                                className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all font-bold ${type === item.id
                                                        ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-600 text-indigo-600'
                                                        : 'border-transparent bg-gray-50 dark:bg-gray-800 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                                                    }`}
                                            >
                                                {item.icon}
                                                {item.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex-3 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 disabled:bg-indigo-400 transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
                                    >
                                        {saving && <Loader2 className="animate-spin" size={20} />}
                                        Save Account
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
