import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { prisma } from '../index.js';

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
    try {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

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
                    gte: startOfMonth,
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
            .filter(t => t.type === 'EXPENSE' && (t.category || t.categoryId))
            .reduce((acc, t) => {
                const cat = t.category || 'Uncategorized';
                acc[cat] = (acc[cat] ?? 0) + Number(t.amount);
                return acc;
            }, {} as Record<string, number>);

        res.json({
            totalBalance,
            monthlyIncome,
            monthlyExpenses,
            categoryBreakdown,
            accountCount: accounts.length,
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
