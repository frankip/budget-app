import { BadgeDollarSign, TrendingUp, TrendingDown } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/30">
                    + Add Transaction
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Balance</p>
                            <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1 space-x-1">
                                <span>KES</span>
                                <span>4,250.00</span>
                            </h3>
                            <div className="flex items-center mt-2 text-sm text-green-600 bg-green-50 px-2 py-1 rounded w-fit">
                                <TrendingUp size={16} className="mr-1" />
                                <span>+12.5%</span>
                            </div>
                        </div>
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                            <BadgeDollarSign size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Monthly Income</p>
                            <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1 space-x-1">
                                <span>KES</span>
                                <span>12,000.00</span>
                            </h3>
                            <div className="flex items-center mt-2 text-sm text-green-600 bg-green-50 px-2 py-1 rounded w-fit">
                                <TrendingUp size={16} className="mr-1" />
                                <span>+5.2%</span>
                            </div>
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl text-green-600">
                            <TrendingUp size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Monthly Expenses</p>
                            <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1 space-x-1">
                                <span>KES</span>
                                <span>7,750.00</span>
                            </h3>
                            <div className="flex items-center mt-2 text-sm text-red-600 bg-red-50 px-2 py-1 rounded w-fit">
                                <TrendingDown size={16} className="mr-1" />
                                <span>-2.1%</span>
                            </div>
                        </div>
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-red-600">
                            <TrendingDown size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Chart Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-80 flex flex-col justify-center items-center">
                    <p className="text-gray-400">Expense Trends Chart Loading...</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-80 flex flex-col justify-center items-center">
                    <p className="text-gray-400">Budget Allocation Chart Loading...</p>
                </div>
            </div>
        </div>
    );
}
