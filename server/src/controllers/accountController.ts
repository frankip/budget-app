import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { prisma } from '../index.js';
import { z } from 'zod';

const createAccountSchema = z.object({
    name: z.string(),
    type: z.enum(['BANK', 'MOBILE_MONEY', 'CASH', 'OTHER']),
    isBank: z.boolean().optional(),
});

export const getAccounts = async (req: AuthRequest, res: Response) => {
    try {
        const accounts = await prisma.account.findMany({
            where: { userId: req.userId },
            include: {
                _count: {
                    select: { transactions: true },
                },
            },
        });

        res.json(accounts);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createAccount = async (req: AuthRequest, res: Response) => {
    try {
        const data = createAccountSchema.parse(req.body);

        const account = await prisma.account.create({
            data: {
                ...data,
                userId: req.userId!,
            },
        });

        res.status(201).json(account);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getAccountById = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;

        const account = await prisma.account.findFirst({
            where: {
                id,
                userId: req.userId,
            },
            include: {
                transactions: {
                    orderBy: { date: 'desc' },
                    take: 50,
                },
            },
        });

        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }

        res.json(account);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
