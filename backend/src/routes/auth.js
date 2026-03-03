import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import prisma from '../utils/db.js';

const router = express.Router();

// Synchronize user from Clerk or get existing
router.post('/sync', requireAuth, async (req, res) => {
    try {
        const clerkId = req.auth?.userId || req.auth?.sessionClaims?.sub;
        if (!clerkId) return res.status(401).json({ error: 'Unauthorized' });

        const { name, email, avatarUrl, role } = req.body;

        let user = await prisma.user.findUnique({
            where: { clerkId }
        });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    clerkId,
                    name: name || 'User',
                    email: email || `${clerkId}@placeholder.com`,
                    avatarUrl,
                    role: role || 'CLIENT'
                }
            });

            if (user.role === 'PROFESSIONAL') {
                await prisma.professionalProfile.create({
                    data: { userId: user.id }
                });
            }
        }

        res.status(200).json({ user });
    } catch (error) {
        console.error('Sync user error:', error);
        res.status(500).json({ error: 'Failed to sync user' });
    }
});

export default router;
