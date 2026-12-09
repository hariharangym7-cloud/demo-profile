import { Router, type Request, type Response } from 'express';
import { createMessage } from '../db';

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
      res.status(400).json({ error: 'Please enter your name (2–100 characters).' });
      return;
    }

    if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim()) || email.trim().length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (typeof message !== 'string' || message.trim().length < 5 || message.trim().length > 2000) {
      res.status(400).json({ error: 'Please enter a message (5–2000 characters).' });
      return;
    }

    const saved = await createMessage({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      id: saved.id,
    });
  } catch (error) {
    console.error('POST /api/contact error:', error);
    res.status(500).json({ error: 'Unable to send message right now. Please try again.' });
  }
});

export default router;
