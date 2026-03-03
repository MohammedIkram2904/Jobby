import express from 'express';
import multer from 'multer';
import cloudinary from '../utils/cloudinary.js';
import { requireAuth } from '../middleware/auth.js';
import fs from 'fs';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', requireAuth, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No image provided' });

        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'jobby'
        });

        // Clean up local temp file
        fs.unlinkSync(req.file.path);

        res.json({ url: result.secure_url });
    } catch (error) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(500).json({ error: 'Image upload failed' });
    }
});

export default router;
