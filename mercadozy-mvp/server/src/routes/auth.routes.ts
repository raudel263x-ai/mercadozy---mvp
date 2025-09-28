import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, country, user_type } = req.body;
    
    // Validar user_type
    if (!['creator', 'buyer'].includes(user_type)) {
      return res.status(400).json({ error: 'user_type debe ser "creator" o "buyer"' });
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Aquí iría la lógica de Prisma para crear el usuario
    // await prisma.user.create({ ... })

    res.status(201).json({ message: 'Usuario creado' });
  } catch (error) {
    res.status(500).json({ error: 'Error en el registro' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validar credenciales con Prisma + bcrypt
    // Generar JWT
    const token = jwt.sign({ userId: 'mock-id' }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token });
  } catch (error) {
    res.status(401).json({ error: 'Credenciales inválidas' });
  }
});

export default router;