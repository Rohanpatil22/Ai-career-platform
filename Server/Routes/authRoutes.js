import express from 'express';
import {registerUser,loginUser} from '../Controllers/authController.js';
import { authMiddleware } from '../middleware/authmiddleware.js';


const router = express.Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.get('/session', authMiddleware, (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });
});

export default router;
