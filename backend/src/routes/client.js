import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import prisma from '../utils/db.js';

const router = express.Router();

router.post('/review', requireAuth, async (req, res) => {
    try {
        const clerkId = req.auth?.userId || req.auth?.sessionClaims?.sub;
        if (!clerkId) return res.status(401).json({ error: 'Unauthorized' });

        const { bookingId, professionalId, rating, comment } = req.body;

        const client = await prisma.user.findUnique({ where: { clerkId } });
        if (!client) return res.status(404).json({ error: 'Client not found' });

        const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
        if (!booking || booking.clientId !== client.id || booking.status !== 'COMPLETED') {
            return res.status(400).json({ error: 'Invalid booking for review' });
        }

        const review = await prisma.review.create({
            data: {
                bookingId,
                clientId: client.id,
                professionalId,
                rating,
                comment
            }
        });

        const aggregations = await prisma.review.aggregate({
            where: { professionalId },
            _avg: { rating: true }
        });

        if (aggregations._avg.rating) {
            await prisma.professionalProfile.update({
                where: { id: professionalId },
                data: { averageRating: aggregations._avg.rating }
            });
        }

        res.status(201).json(review);
    } catch (error) {
        console.error('Submit review error:', error);
        res.status(500).json({ error: 'Failed to submit review' });
    }
});

export default router;
