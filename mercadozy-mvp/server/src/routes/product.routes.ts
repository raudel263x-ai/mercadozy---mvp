import { Router } from 'express';
import { v2 as cloudinary } from 'cloudinary';

const router = Router();

// POST /api/products
router.post('/', async (req, res) => {
  try {
    const { title, description, price_usd, price_usdt, category, tags, file_url } = req.body;
    
    // Validar que al menos un precio esté presente
    if (!price_usd && !price_usdt) {
      return res.status(400).json({ error: 'Debe especificar precio en USD o USDT' });
    }

    // Aquí iría la lógica de Prisma para crear el producto
    // const product = await prisma.product.create({ ... })

    res.status(201).json({ message: 'Producto creado', id: 'mock-id' });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    // Simular datos de producto
    const mockProduct = {
      id: req.params.id,
      title: 'Generador de memes con IA',
      description: 'Crea memes virales personalizados en segundos usando IA creativa.',
      price_usdt: 15.99,
      price_usd: null,
      category: 'ai',
      category_label: 'IA Creativa',
      tags: ['IA', 'memes', 'automatización', 'script'],
      file_url: 'https://example.com/meme-ai.zip',
      creator: { name: 'DevLoco' }
    };
    res.json(mockProduct);
  } catch (error) {
    res.status(404).json({ error: 'Producto no encontrado' });
  }
});

export default router;