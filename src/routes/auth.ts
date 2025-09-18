import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import rateLimit from 'express-rate-limit';
import { queryFirst } from '../services/mssqlService.js';
import type { UserRecord } from '../types.js';

const JWT_SECRET = 'mi-clave-super-secreta';

const router = express.Router();

//-> Login rate limmiting

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Max 5 login tries
    message: {
        error: 'Demasiados intentos de login, intenta en 15 minutos'
    },
    skipSuccessfulRequests: true
});

router.post('/login', loginLimiter, async (req, res) => {
    console.log('Login attempt:', req.body);
    const { userName, password } = req.body;

    try {
        if (!userName || !password) {
            return res.status(400).json({ error: 'Email y password requeridos' });
        }

        const first = await queryFirst<UserRecord>(
            'SELECT * FROM Users WHERE UserName = @userName', { userName }
        );
        if (!first.ok) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const user = first.data!;
        const compared = await bcrypt.compare(password, user.password);

        if (!compared) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.userName },
            JWT_SECRET,
            { expiresIn: '15s' }
        );

        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario: { id: user.id, userName: user.userName }
        });

    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

export default router;