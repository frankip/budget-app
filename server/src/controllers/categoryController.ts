import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { prisma } from '../index.js';
import { z } from 'zod';

const createCategorySchema = z.object({
    name: z.string().min(1),
    type: z.enum(['INCOME', 'EXPENSE']),
});

export const getCategories = async (_req: AuthRequest, res: Response) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: { name: 'asc' },
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
    try {
        const { name, type } = createCategorySchema.parse(req.body);

        // Check if category already exists
        const existing = await prisma.category.findUnique({
            where: { name }
        });

        if (existing) {
            return res.status(400).json({ error: 'Category already exists' });
        }

        const category = await prisma.category.create({
            data: { name, type }
        });

        res.status(201).json(category);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.issues });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};
