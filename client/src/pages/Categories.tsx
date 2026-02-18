import { useEffect, useState } from 'react';
import { Tag, Plus, Loader2, ArrowUpCircle, ArrowDownCircle, MoreVertical } from 'lucide-react';
import api from '../api/axios';

interface Category {
    id: string;
    name: string;
    type: 'INCOME' | 'EXPENSE';
}

export default function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [type, setType] = useState<'INCOME' | 'EXPENSE'>('EXPENSE');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Failed to fetch categories', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.post('/categories', { name, type });
            setName('');
            setIsModalOpen(false);
            fetchCategories();
        } catch (error) {
            console.error('Failed to create category', error);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 border-4 border-brand-dark/10 border-t-brand-green rounded-full animate-spin"></div>
                <p className="text-brand-dark font-black tracking-widest text-xs uppercase">Indexing Taxonomies...</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-5xl font-black text-brand-dark tracking-tighter">
                        Taxonomy
                    </h1>
                    <p className="text-brand-dark/40 font-bold mt-2 tracking-tight">Defining the semantic structure of your cashflow</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-3 bg-brand-dark text-brand-white px-8 py-5 rounded-2xl font-black text-sm tracking-widest transition-all shadow-2xl shadow-brand-dark/20 hover:-translate-y-1 active:scale-95 border-2 border-brand-dark hover:bg-transparent hover:text-brand-dark"
                >
                    <Plus size={20} />
                    NEW CATEGORY
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((category) => (
                    <div key={category.id} className="bg-white p-8 rounded-3xl shadow-xl border border-brand-beige/30 group hover:border-brand-dark transition-all duration-500 relative overflow-hidden">
                        <div className="flex justify-between items-start mb-8">
                            <div className={`p-4 rounded-2xl ${category.type === 'INCOME' ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-red/10 text-brand-red'}`}>
                                {category.type === 'INCOME' ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                            </div>
                            <button className="text-brand-dark/20 hover:text-brand-dark p-2 transition-colors">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        <div>
                            <h4 className="text-2xl font-black text-brand-dark tracking-tight">{category.name}</h4>
                            <p className="text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.2em] mt-1">{category.type} ALLOCATION</p>
                        </div>

                        <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Tag size={100} className="text-brand-dark rotate-12" />
                        </div>
                    </div>
                ))}

                {categories.length === 0 && (
                    <div className="col-span-full py-32 bg-brand-beige/10 rounded-3xl border-4 border-dashed border-brand-beige/30 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-6 text-brand-beige">
                            <Tag size={32} />
                        </div>
                        <h3 className="text-2xl font-black text-brand-dark tracking-tight">No Schema Defined</h3>
                        <p className="text-brand-dark/40 max-w-xs mt-2 font-bold px-10">Establish your organizational primitives to begin structured tracking.</p>
                    </div>
                )}
            </div>

            {/* Premium Create Category Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-brand-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
                        <div className="p-12">
                            <header className="mb-10">
                                <h3 className="text-4xl font-black text-brand-dark tracking-tighter">New Primitive</h3>
                                <p className="text-brand-dark/40 font-bold mt-1 uppercase text-[0.6rem] tracking-[0.3em]">Classification Schema Setup</p>
                            </header>

                            <form onSubmit={handleCreateCategory} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Label Identity</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black text-lg placeholder:text-brand-dark/10"
                                        placeholder="Category Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Logical Flow</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { id: 'EXPENSE', label: 'Outflow', icon: <ArrowDownCircle size={20} /> },
                                            { id: 'INCOME', label: 'Inflow', icon: <ArrowUpCircle size={20} /> },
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
                                        Establish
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
