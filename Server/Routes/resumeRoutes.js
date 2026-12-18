import epress from 'express';
import {uploadresume} from '../Controllers/resumeController.js';
import {upload} from '../middleware/uploadmiddleware.js';
import {authMiddleware} from '../middleware/authmiddleware.js';
import Resume from '../models/Resume.js';
import mongoose from 'mongoose';

const router=epress.Router();

console.log('Resume routes initialized...');
router.post('/upload',authMiddleware,upload.single('resume'),uploadresume);
router.get('/latest', authMiddleware, async (req, res) => {
  const resume = await Resume.findOne({ user: req.user._id })
    .sort({ createdAt: -1 }).select('analysis originalFile createdAt analysisDismissedAt').lean();
  res.json({ resume: resume && !resume.analysisDismissedAt ? resume : null });
});

router.patch('/:id/dismiss', authMiddleware, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid resume ID.' });
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { analysisDismissedAt: new Date() },
    { new: true }
  ).select('_id');
  if (!resume) return res.status(404).json({ message: 'Resume not found.' });
  res.json({ message: 'Resume review dismissed.' });
});

export default router;  

