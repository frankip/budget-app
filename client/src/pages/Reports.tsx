import { TrendingUp, PieChart, BarChart3, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function Reports() {
    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-5xl font-black text-brand-dark tracking-tighter">
                        Analytics
                    </h1>
                    <p className="text-brand-dark/40 font-bold mt-2 tracking-tight">Deep insights into your financial behavior</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Savings Rate', value: '32%', icon: <TrendingUp size={20} />, color: 'bg-brand-green' },
                    { label: 'Top Category', value: 'Food', icon: <PieChart size={20} />, color: 'bg-brand-dark' },
                    { label: 'Monthly Burn', value: 'KES 45k', icon: <BarChart3 size={20} />, color: 'bg-brand-red' },
                    { label: 'Budget Goal', value: '85%', icon: <Target size={20} />, color: 'bg-brand-beige' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-brand-beige/30 relative overflow-hidden group">
                        <div className={`p-4 ${stat.color} ${stat.color === 'bg-brand-beige' ? 'text-brand-dark' : 'text-brand-white'} rounded-2xl w-fit mb-6 shadow-2xl`}>
                            {stat.icon}
                        </div>
                        <p className="text-[0.6rem] font-black text-brand-dark/30 uppercase tracking-[0.2em]">{stat.label}</p>
                        <h4 className="text-3xl font-black text-brand-dark mt-1 tracking-tighter">{stat.value}</h4>
                    </div>
                ))}
            </div>

            <div className="bg-brand-dark p-12 md:p-20 rounded-3xl text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(43,151,32,0.15),transparent)] pointer-events-none" />
                <h2 className="text-4xl md:text-6xl font-black text-brand-white tracking-tighter mb-6 relative z-10">Advanced Intelligence</h2>
                <p className="text-brand-beige/60 font-bold text-lg max-w-xl mx-auto mb-10 relative z-10">
                    Our neural analysis engine is currently processing your transaction patterns to provide personalized optimization strategies.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
                    <div className="px-8 py-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                        <span className="text-[0.6rem] font-black text-brand-beige uppercase tracking-widest">Processing History</span>
                    </div>
                    <div className="px-8 py-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3 opacity-50">
                        <div className="w-2 h-2 rounded-full bg-brand-beige" />
                        <span className="text-[0.6rem] font-black text-brand-beige uppercase tracking-widest">Predicting Future</span>
                    </div>
                </div>

                <div className="mt-16 pt-16 border-t border-white/5 flex flex-wrap justify-center gap-12">
                    <div className="flex flex-col items-center gap-2">
                        <ArrowUpRight className="text-brand-green" size={32} />
                        <span className="text-[0.5rem] font-black text-brand-beige/40 uppercase tracking-[0.4em]">Cashflow +12%</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <ArrowDownRight className="text-brand-red" size={32} />
                        <span className="text-[0.5rem] font-black text-brand-beige/40 uppercase tracking-[0.4em]">Debt -5%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
