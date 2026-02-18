import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { prisma } from '../index.js';
import { z } from 'zod';
import { Prisma } from '@prisma/client';

const createTransactionSchema = z.object({
    accountId: z.string(),
    amount: z.number().positive(),
    type: z.enum(['INCOME', 'EXPENSE']),
    date: z.string().datetime(),
    category: z.string().optional(),
    categoryId: z.string().optional(),
    description: z.string().optional(),
    recipient: z.string().optional(),
    cost: z.number().optional(),
});

export const getTransactions = async (req: AuthRequest, res: Response) => {
    try {
        const { accountId, startDate, endDate, type, categoryId } = req.query;

        const where: Prisma.TransactionWhereInput = {
            account: {
                userId: req.userId!,
            },
        };

        if (accountId) {
            where.accountId = accountId as string;
        }

        if (categoryId) {
            where.categoryId = categoryId as string;
        }

        if (startDate ?? endDate) {
            where.date = {};
            if (startDate) (where.date as Prisma.DateTimeFilter).gte = new Date(startDate as string);
            if (endDate) (where.date as Prisma.DateTimeFilter).lte = new Date(endDate as string);
        }

        if (type) {
            where.type = type as 'INCOME' | 'EXPENSE';
        }

        const transactions = await prisma.transaction.findMany({
            where,
            include: {
                account: {
                    select: {
                        id: true,
                        name: true,
                        type: true,
                    },
                },
                categoryRef: true,
            },
            orderBy: { date: 'desc' },
        });

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createTransaction = async (req: AuthRequest, res: Response) => {
    try {
        const data = createTransactionSchema.parse(req.body);

        // Verify account belongs to user
        const account = await prisma.account.findFirst({
            where: {
                id: data.accountId,
                userId: req.userId!,
            },
        });

        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }

        const transaction = await prisma.transaction.create({
            data: {
                accountId: data.accountId,
                amount: new Prisma.Decimal(data.amount),
                type: data.type,
                date: new Date(data.date),
                category: data.category ?? null,
                categoryId: data.categoryId ?? null,
                description: data.description ?? null,
                recipient: data.recipient ?? null,
                cost: data.cost != null ? new Prisma.Decimal(data.cost) : null,
            },
            include: {
                account: true,
                categoryRef: true,
            },
        });

        // Update account balance
        const balanceChange = data.type === 'INCOME' ? data.amount : -data.amount;
        await prisma.account.update({
            where: { id: data.accountId },
            data: {
                balance: {
                    increment: balanceChange,
                },
            },
        });

        res.status(201).json(transaction);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.issues });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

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
            .filter(t => t.type === 'EXPENSE' && t.category)
            .reduce((acc, t) => {
                const cat = t.category ?? 'Uncategorized';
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
