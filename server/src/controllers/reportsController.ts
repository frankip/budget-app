import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { prisma } from '../index.js';
import { startOfMonth, endOfMonth, eachDayOfInterval, format, isSameDay } from 'date-fns';

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
    try {
        const now = new Date();
        const start = startOfMonth(now);
        const end = endOfMonth(now);

        // Get all accounts
        const accounts = await prisma.account.findMany({
            where: { userId: req.userId! },
        });

        const totalBalance = accounts.reduce((sum, acc) => sum + Number(acc.balance), 0);

        // Get monthly transactions
        const monthlyTransactions = await prisma.transaction.findMany({
            where: {
                account: {
                    userId: req.userId!,
                },
                date: {
                    gte: start,
                    lte: end,
                },
            },
        });

        const monthlyIncome = monthlyTransactions
            .filter(t => t.type === 'INCOME')
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const monthlyExpenses = monthlyTransactions
            .filter(t => t.type === 'EXPENSE')
            .reduce((sum, t) => sum + Number(t.amount), 0);

        // Category breakdown
        const categoryBreakdown = monthlyTransactions
            .filter(t => t.type === 'EXPENSE')
            .reduce((acc, t) => {
                const cat = t.category || 'Uncategorized';
                acc[cat] = (acc[cat] ?? 0) + Number(t.amount);
                return acc;
            }, {} as Record<string, number>);

        // Daily spending trend
        const days = eachDayOfInterval({ start, end });
        const dailyTrend = days.map(day => {
            const dayExpenses = monthlyTransactions
                .filter(t => t.type === 'EXPENSE' && isSameDay(new Date(t.date), day))
                .reduce((sum, t) => sum + Number(t.amount), 0);

            const dayIncome = monthlyTransactions
                .filter(t => t.type === 'INCOME' && isSameDay(new Date(t.date), day))
                .reduce((sum, t) => sum + Number(t.amount), 0);

            return {
                date: format(day, 'MMM dd'),
                expenses: dayExpenses,
                income: dayIncome,
            };
        });

        res.json({
            totalBalance,
            monthlyIncome,
            monthlyExpenses,
            categoryBreakdown: Object.entries(categoryBreakdown).map(([name, value]) => ({ name, value })),
            dailyTrend,
            accountCount: accounts.length,
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
