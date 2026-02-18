import { useEffect, useState } from 'react';
import { Wallet, Plus, Loader2, CreditCard, Smartphone, Banknote, MoreVertical, ShieldCheck } from 'lucide-react';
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
            case 'BANK': return <CreditCard size={28} />;
            case 'MOBILE_MONEY': return <Smartphone size={28} />;
            case 'CASH': return <Banknote size={28} />;
            default: return <Wallet size={28} />;
        }
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 border-4 border-brand-dark/10 border-t-brand-green rounded-full animate-spin"></div>
                <p className="text-brand-dark font-black tracking-widest text-xs uppercase">Verifying Assets...</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-5xl font-black text-brand-dark tracking-tighter">
                        Treasury
                    </h1>
                    <p className="text-brand-dark/40 font-bold mt-2 tracking-tight">Managing your decentralized wealth containers</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-3 bg-brand-green text-brand-white px-8 py-5 rounded-2xl font-black text-sm tracking-widest transition-all shadow-2xl shadow-brand-green/20 hover:scale-105 active:scale-95 border-2 border-brand-green hover:bg-transparent hover:text-brand-green"
                >
                    <Plus size={20} />
                    NEW ACCOUNT
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {accounts.map((account) => (
                    <div key={account.id} className="bg-white p-10 rounded-3xl shadow-xl border border-brand-beige/30 group hover:border-brand-dark transition-all duration-500 relative overflow-hidden">
                        <div className="flex justify-between items-start mb-12">
                            <div className="p-5 bg-brand-dark text-brand-white rounded-2xl shadow-2xl shadow-brand-dark/20 group-hover:bg-brand-green transition-colors duration-500">
                                {getIcon(account.type)}
                            </div>
                            <button className="text-brand-dark/20 hover:text-brand-dark p-2 transition-colors">
                                <MoreVertical size={24} />
                            </button>
                        </div>

                        <div className="space-y-1">
                            <h4 className="text-2xl font-black text-brand-dark tracking-tight">{account.name}</h4>
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                                <p className="text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.2em]">{account.type.replace('_', ' ')}</p>
                            </div>
                        </div>

                        <div className="mt-12 pt-10 border-t border-brand-beige/20 flex flex-col gap-2">
                            <p className="text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.3em]">Available Balance</p>
                            <div className="flex items-baseline gap-2">
                                <p className="text-4xl font-black text-brand-dark tracking-tighter">
                                    {new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(account.balance)}
                                </p>
                            </div>
                        </div>

                        <div className="absolute bottom-10 right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                            <ShieldCheck size={80} className="text-brand-dark" />
                        </div>
                    </div>
                ))}

                {accounts.length === 0 && (
                    <div className="col-span-full py-32 bg-brand-beige/10 rounded-3xl border-4 border-dashed border-brand-beige/30 flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-8 text-brand-beige">
                            <Wallet size={48} />
                        </div>
                        <h3 className="text-3xl font-black text-brand-dark tracking-tight">Empty Treasury</h3>
                        <p className="text-brand-dark/40 max-w-xs mt-4 font-bold px-6">Initialize your first financial container to begin tracking assets.</p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="mt-10 font-black text-brand-green text-sm tracking-widest uppercase hover:tracking-[0.2em] transition-all"
                        >
                            + INITIALIZE NOW
                        </button>
                    </div>
                )}
            </div>

            {/* Premium Create Account Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-brand-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
                        <div className="p-12">
                            <header className="mb-10">
                                <h3 className="text-4xl font-black text-brand-dark tracking-tighter">New Container</h3>
                                <p className="text-brand-dark/40 font-bold mt-1 uppercase text-[0.6rem] tracking-[0.3em]">Accounting Protocol Setup</p>
                            </header>

                            <form onSubmit={handleCreateAccount} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Display Label</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black text-lg placeholder:text-brand-dark/10"
                                        placeholder="Vault Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Class Specification</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { id: 'BANK', label: 'Bank', icon: <CreditCard size={20} /> },
                                            { id: 'MOBILE_MONEY', label: 'Mobile', icon: <Smartphone size={20} /> },
                                            { id: 'CASH', label: 'Cash', icon: <Banknote size={20} /> },
                                            { id: 'OTHER', label: 'Other', icon: <Wallet size={20} /> },
                                        ].map((item) => (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setType(item.id as any)}
                                                className={`flex items-center gap-4 px-6 py-5 rounded-2xl border-4 transition-all font-black ${type === item.id
                                                    ? 'bg-brand-dark border-brand-dark text-brand-white shadow-xl shadow-brand-dark/20'
                                                    : 'border-transparent bg-brand-beige/20 text-brand-dark/40 hover:bg-brand-beige/40'
                                                    }`}
                                            >
                                                {item.icon}
                                                <span className="text-xs uppercase tracking-widest">{item.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-6 bg-brand-beige/20 text-brand-dark rounded-2xl font-black text-xs tracking-widest hover:bg-brand-beige/40 transition-all uppercase"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex-[2] py-6 bg-brand-green text-brand-white rounded-2xl font-black text-xs tracking-widest hover:bg-brand-dark transition-all shadow-xl shadow-brand-green/20 flex items-center justify-center gap-3 uppercase"
                                    >
                                        {saving && <Loader2 className="animate-spin" size={18} />}
                                        Initialize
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
