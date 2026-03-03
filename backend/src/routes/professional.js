import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import prisma from '../utils/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { skill, q } = req.query;

        let filter = {
            role: 'PROFESSIONAL',
            professionalProfile: {
                isVerified: true
            }
        };

        if (skill) {
            filter.professionalProfile.skills = {
                some: {
                    skill: { name: { contains: skill, mode: 'insensitive' } }
                }
            };
        }

        if (q) {
            filter.name = { contains: q, mode: 'insensitive' };
        }

        const professionals = await prisma.user.findMany({
            where: filter,
            include: {
                professionalProfile: {
                    include: {
                        skills: { include: { skill: true } }
                    }
                }
            }
        });

        res.json(professionals);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch professionals' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const professional = await prisma.user.findFirst({
            where: { id, role: 'PROFESSIONAL' },
            include: {
                professionalProfile: {
                    include: {
                        skills: { include: { skill: true } },
                        workGallery: true,
                        reviews: { include: { client: true } }
                    }
                }
            }
        });

        if (!professional) return res.status(404).json({ error: 'Not found' });
        res.json(professional);
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
});

export default router;
