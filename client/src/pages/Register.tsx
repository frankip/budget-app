import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/axios';
import { Wallet, Loader2, Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await api.post('/auth/register', { name, email, password });
            login(response.data.user);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Registration Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-brand-white flex items-center justify-center p-6 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-brand-beige/20 rounded-full -mr-32 -mt-32 blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-brand-green/5 rounded-full -ml-32 -mb-32 blur-[100px]" />

            <div className="w-full max-w-xl relative animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-dark text-brand-white rounded-2xl shadow-2xl mb-8">
                        <Wallet size={36} />
                    </div>
                    <h1 className="text-5xl font-black text-brand-dark tracking-tighter mb-4">
                        New Protocol
                    </h1>
                    <p className="text-brand-dark/40 font-bold uppercase text-[0.6rem] tracking-[0.4em]">Initialize Identity</p>
                </div>

                <div className="bg-white p-12 rounded-3xl shadow-2xl border border-brand-beige/30">
                    {error && (
                        <div className="mb-8 p-6 bg-brand-red/10 border-2 border-brand-red/20 text-brand-red rounded-3xl flex items-center gap-3 animate-in shake duration-300">
                            <ShieldCheck size={20} />
                            <p className="text-xs font-black uppercase tracking-widest">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3 group">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Full Name</label>
                            <div className="relative">
                                <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20 group-focus-within:text-brand-green transition-colors" size={20} />
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black text-lg placeholder:text-brand-dark/10"
                                    placeholder="e.g. Satoshi Nakamoto"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-3 group">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20 group-focus-within:text-brand-green transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black text-lg placeholder:text-brand-dark/10"
                                    placeholder="name@domain.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-3 group">
                            <label className="text-[0.6rem] font-black text-brand-dark uppercase tracking-[0.3em] ml-2">Master Key</label>
                            <div className="relative">
                                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/20 group-focus-within:text-brand-green transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-16 pr-8 py-6 bg-brand-beige/20 border-2 border-transparent focus:border-brand-dark rounded-2xl outline-none transition-all text-brand-dark font-black text-lg placeholder:text-brand-dark/10"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-6 bg-brand-dark text-brand-white rounded-2xl font-black text-sm tracking-[0.2em] hover:bg-brand-green transition-all duration-500 shadow-2xl shadow-brand-dark/20 flex items-center justify-center gap-4 group"
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>
                                    CREATE ACCOUNT
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-brand-dark/40 font-bold text-sm">
                            Already tracked?{' '}
                            <Link to="/login" className="text-brand-green font-black hover:text-brand-dark transition-colors uppercase tracking-widest text-xs">
                                Access Vault
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-12 text-center opacity-20">
                    <p className="text-[0.5rem] font-black tracking-[0.5em] text-brand-dark uppercase">© 2026 VibeBudget FinTech Systems</p>
                </div>
            </div>
        </div>
    );
}
