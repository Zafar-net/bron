const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth');
const User = require('../models/User');

router.get('/me', authMiddleware, async (req, res) => {
    try {
        console.log('Decoded user:', req.user); // Token ichidan ma'lumot

        const user = await User.findByPk(req.user.id); // attributes ishlamaydi

        if (!user) {
            return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
        }

        // Faqat kerakli maydonlarni yuboramiz
        const { id, name, phone, role } = user;

        res.json({ id, name, phone, role });
    } catch (error) {
        console.error('GET /me error:', error);
        res.status(500).json({ message: 'Server xatosi' });
    }
});

module.exports = router;