import { useState, useEffect } from 'react';
import { X, Loader2, ArrowUpCircle, ArrowDownCircle, DollarSign, Calendar, Tag, FileText, User, ShieldCheck } from 'lucide-react';
import api from '../api/axios';

interface Account {
    id: string;
    name: string;
}

interface Category {
    id: string;
    name: string;
}

interface TransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function TransactionModal({ isOpen, onClose, onSuccess }: TransactionModalProps) {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);

    const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');
    const [amount, setAmount] = useState('');
    const [accountId, setAccountId] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [description, setDescription] = useState('');
    const [recipient, setRecipient] = useState('');

    useEffect(() => {
        if (isOpen) {
            fetchData();
        }
    }, [isOpen]);

    const fetchData = async () => {
        try {
            const [accRes, catRes] = await Promise.all([
                api.get('/accounts'),
                api.get('/categories')
            ]);
            setAccounts(accRes.data);
            setCategories(catRes.data);
            if (accRes.data.length > 0) setAccountId(accRes.data[0].id);
        } catch (error) {
            console.error('Failed to fetch data', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/transactions', {
                accountId,
                amount: parseFloat(amount),
                type,
                date: new Date(date).toISOString(),
                categoryId: categoryId || undefined,
                description,
                recipient
            });
            onSuccess();
            onClose();
            // Reset form
            setAmount('');
            setDescription('');
            setRecipient('');
        } catch (error) {
            console.error('Failed to create transaction', error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose}></div>
            <div className="relative bg-brand-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
                <div className="flex justify-between items-center p-12 pb-6">
                    <div>
                        <h3 className="text-4xl font-black text-brand-dark tracking-tighter">New Entry</h3>
                        <p className="text-brand-dark/40 font-bold mt-1 uppercase text-[0.6rem] tracking-[0.3em]">Transaction Protocol</p>
                    </div>
                    <button onClick={onClose} className="p-4 hover:bg-brand-beige/20 rounded-2xl transition-colors">
                        <X size={28} className="text-brand-dark" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-12 pt-6 space-y-8 max-h-[75vh] overflow-y-auto">
                    {/* Type Selector */}
                    <div className="flex gap-4 p-2 bg-brand-beige/20 rounded-3xl">
                        <button
                            type="button"
                            onClick={() => setType('EXPENSE')}
                            className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-black text-xs tracking-widest uppercase transition-all ${type === 'EXPENSE'
                                ? 'bg-brand-red text-brand-white shadow-xl shadow-brand-red/20'
                                : 'text-brand-dark/40 hover:text-brand-red'
                                }`}
                        >
                            <ArrowDownCircle size={20} />
                            Expense
                        </button>
                        <button
                            type="button"
                            onClick={() => setType('INCOME')}
                            className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-black text-xs tracking-widest uppercase transition-all ${type === 'INCOME'
                                ? 'bg-brand-green text-brand-white shadow-xl shadow-brand-green/20'
                                : 'text-brand-dark/40 hover:text-brand-green'
                                }`}
                        >
                            <ArrowUpCircle size={20} />
                            Income
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Amount */}
                        <div className="space-y-3">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Magnitude (KES)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20" size={20} />
                                <input
                                    type="number"
                                    required
                                    step="0.01"
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black text-2xl placeholder:text-brand-dark/10"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Date */}
                        <div className="space-y-3">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Timestamp</label>
                            <div className="relative">
                                <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20" size={20} />
                                <input
                                    type="date"
                                    required
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Account Selection */}
                    <div className="space-y-3">
                        <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Resource Origin</label>
                        <select
                            required
                            className="w-full px-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black appearance-none cursor-pointer"
                            value={accountId}
                            onChange={(e) => setAccountId(e.target.value)}
                        >
                            <option value="" disabled>Select Vault</option>
                            {accounts.map(acc => (
                                <option key={acc.id} value={acc.id}>{acc.name}</option>
                            ))}
                        </select>
                        {accounts.length === 0 && (
                            <p className="text-[0.6rem] text-brand-red font-black uppercase tracking-widest ml-2 flex items-center gap-2">
                                <ShieldCheck size={12} />
                                Infrastructure required: create account first
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Category Selection */}
                        <div className="space-y-3">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Classification</label>
                            <div className="relative">
                                <Tag className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20" size={20} />
                                <select
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black appearance-none cursor-pointer"
                                    value={categoryId}
                                    onChange={(e) => setCategoryId(e.target.value)}
                                >
                                    <option value="">Miscellaneous</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Recipient */}
                        <div className="space-y-3">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Entity Reference</label>
                            <div className="relative">
                                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20" size={20} />
                                <input
                                    type="text"
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black placeholder:text-brand-dark/10"
                                    placeholder="Recipient Name"
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-3">
                        <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Annotation</label>
                        <div className="relative">
                            <FileText className="absolute left-6 top-8 text-brand-dark/20" size={20} />
                            <textarea
                                className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-3xl outline-none transition-all text-brand-dark font-black h-32 resize-none placeholder:text-brand-dark/10"
                                placeholder="Details and context..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex gap-6 pt-6 sticky bottom-0 bg-brand-white pb-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-6 bg-brand-beige/20 text-brand-dark rounded-2xl font-black text-xs tracking-widest uppercase hover:bg-brand-beige/40 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading || accounts.length === 0}
                            className="flex-[2] py-6 bg-brand-dark text-brand-white rounded-2xl font-black text-xs tracking-widest uppercase hover:bg-brand-green transition-all shadow-2xl shadow-brand-dark/20 flex items-center justify-center gap-3"
                        >
                            {loading && <Loader2 className="animate-spin" size={20} />}
                            Finalize Transaction
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
