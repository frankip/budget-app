import { useEffect, useState } from 'react';
import { ListFilter, Search, ArrowUpCircle, ArrowDownCircle, MoreHorizontal, Calendar, Tag } from 'lucide-react';
import api from '../api/axios';

interface Transaction {
    id: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE';
    date: string;
    description: string;
    recipient: string;
    category?: string;
    account: {
        name: string;
    }
}

export default function Transactions() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const response = await api.get('/transactions');
            setTransactions(response.data);
        } catch (error) {
            console.error('Failed to fetch transactions', error);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(value);
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 border-4 border-brand-dark/10 border-t-brand-green rounded-full animate-spin"></div>
                <p className="text-brand-dark font-black tracking-widest text-xs uppercase animate-pulse">Scanning Ledger...</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-5xl font-black text-brand-dark tracking-tighter">
                        Ledger
                    </h1>
                    <p className="text-brand-dark/40 font-bold mt-2 tracking-tight">Chronological record of all asset movements</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/30" size={18} />
                        <input
                            type="text"
                            className="w-full pl-14 pr-6 py-4 bg-brand-beige/20 rounded-2xl border-2 border-transparent focus:border-brand-dark outline-none font-black text-xs"
                            placeholder="SEARCH REFERENCE"
                        />
                    </div>
                    <button className="p-4 bg-brand-dark text-brand-white rounded-2xl hover:bg-brand-green transition-colors">
                        <ListFilter size={20} />
                    </button>
                </div>
            </header>

            <div className="bg-white rounded-3xl shadow-2xl border border-brand-beige/30 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-brand-beige/20">
                                <th className="px-10 py-8 text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.3em]">Temporal Entity</th>
                                <th className="px-10 py-8 text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.3em]">Identity & Origin</th>
                                <th className="px-10 py-8 text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.3em]">Classification</th>
                                <th className="px-10 py-8 text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.3em] text-right">Magnitude</th>
                                <th className="px-10 py-8 text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.3em]"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-beige/10">
                            {transactions.map((trx) => (
                                <tr key={trx.id} className="group hover:bg-brand-beige/5 transition-colors">
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-brand-beige/20 rounded-2xl flex flex-col items-center justify-center">
                                                <span className="text-[0.6rem] font-black text-brand-dark uppercase">{new Date(trx.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                                                <span className="text-lg font-black text-brand-dark leading-none">{new Date(trx.date).getDate()}</span>
                                            </div>
                                            <div className="hidden lg:block">
                                                <p className="text-xs font-black text-brand-dark uppercase tracking-tight">{new Date(trx.date).toLocaleDateString('en-US', { weekday: 'long' })}</p>
                                                <p className="text-[0.6rem] font-bold text-brand-dark/30">{new Date(trx.date).getFullYear()}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-3 rounded-2xl ${trx.type === 'INCOME' ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-red/10 text-brand-red'}`}>
                                                {trx.type === 'INCOME' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-brand-dark tracking-tight">{trx.description || trx.recipient || 'Untitled Entry'}</p>
                                                <p className="text-[0.55rem] font-black text-brand-dark/20 uppercase tracking-[0.2em]">{trx.account.name}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-beige/30 rounded-full">
                                            <Tag size={12} className="text-brand-dark/40" />
                                            <span className="text-[0.6rem] font-black text-brand-dark uppercase tracking-widest">{trx.category || 'GENERAL'}</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8 text-right">
                                        <p className={`text-lg font-black tracking-tighter ${trx.type === 'INCOME' ? 'text-brand-green' : 'text-brand-dark'}`}>
                                            {trx.type === 'INCOME' ? '+' : '-'}{formatCurrency(trx.amount)}
                                        </p>
                                    </td>
                                    <td className="px-10 py-8 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 text-brand-dark/20 hover:text-brand-dark transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {transactions.length === 0 && (
                    <div className="py-32 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 bg-brand-beige/20 rounded-2xl flex items-center justify-center mb-6 text-brand-beige">
                            <Calendar size={36} />
                        </div>
                        <h3 className="text-2xl font-black text-brand-dark tracking-tight">No Temporal Data</h3>
                        <p className="text-brand-dark/40 font-bold max-w-xs mt-2 px-10">Historical records will appear here as you commit transactions to the ledger.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
