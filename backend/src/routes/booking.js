import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import prisma from '../utils/db.js';

const router = express.Router();

router.post('/', requireAuth, async (req, res) => {
    try {
        const clerkId = req.auth?.userId || req.auth?.sessionClaims?.sub;
        if (!clerkId) return res.status(401).json({ error: 'Unauthorized' });

        const { professionalId, skillId, address, scheduledAt, price } = req.body;

        const client = await prisma.user.findUnique({ where: { clerkId } });
        if (!client) return res.status(404).json({ error: 'Client not found. Please sync your account first.' });

        const booking = await prisma.booking.create({
            data: {
                clientId: client.id,
                professionalId,
                skillId,
                address,
                scheduledAt: new Date(scheduledAt),
                price: parseFloat(price),
                status: 'REQUESTED'
            }
        });

        res.status(201).json(booking);
    } catch (error) {
        console.error('Create booking error:', error);
        res.status(500).json({ error: 'Failed to create booking' });
    }
});

router.get('/my-bookings', requireAuth, async (req, res) => {
    try {
        const clerkId = req.auth?.userId || req.auth?.sessionClaims?.sub;
        if (!clerkId) return res.status(401).json({ error: 'Unauthorized' });

        const user = await prisma.user.findUnique({ where: { clerkId } });
        if (!user) return res.status(404).json({ error: 'User not found. Please sync your account first.' });

        let bookings;
        if (user.role === 'CLIENT') {
            bookings = await prisma.booking.findMany({
                where: { clientId: user.id },
                include: {
                    professional: {
                        include: { user: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            });
        } else {
            const profile = await prisma.professionalProfile.findUnique({ where: { userId: user.id } });
            if (!profile) return res.json([]);

            bookings = await prisma.booking.findMany({
                where: { professionalId: profile.id },
                include: { client: true },
                orderBy: { createdAt: 'desc' }
            });
        }

        res.json(bookings);
    } catch (error) {
        console.error('Fetch bookings error:', error);
        res.status(500).json({ error: 'Failed to fetch bookings' });
    }
});

router.patch('/:id/status', requireAuth, async (req, res) => {
    try {
        const clerkId = req.auth?.userId || req.auth?.sessionClaims?.sub;
        if (!clerkId) return res.status(401).json({ error: 'Unauthorized' });

        const { id } = req.params;
        const { status } = req.body;

        const user = await prisma.user.findUnique({ where: { clerkId } });
        const booking = await prisma.booking.findUnique({ where: { id }, include: { professional: true } });

        if (!user || !booking) return res.status(404).json({ error: 'Not found' });

        if (user.role === 'PROFESSIONAL' && booking.professional.userId !== user.id) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        const updated = await prisma.booking.update({
            where: { id },
            data: { status }
        });

        res.json(updated);
    } catch (error) {
        console.error('Update booking error:', error);
        res.status(500).json({ error: 'Failed to update booking' });
    }
});

export default router;
