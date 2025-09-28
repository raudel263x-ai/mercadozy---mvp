import { useState } from 'react';
import axios from 'axios';

const CATEGORIES = [
  { value: 'software', label: 'Software / Scripts' },
  { value: '3d', label: 'Modelos 3D / Escaneos' },
  { value: 'ai', label: 'IA Creativa' },
  { value: 'experiment', label: 'Experimentos Digitales' },
  { value: 'hybrid', label: 'Producto Híbrido' }
];

export default function CreateProduct() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price_usd: '',
    price_usdt: '',
    category: 'software',
    tags: ''
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      // Subir archivo a Cloudinary (simulado)
      const fileData = new FormData();
      fileData.append('file', file);
      fileData.append('upload_preset', 'mercadozy'); // Configura en Cloudinary
      
      const uploadRes = await fetch('https://api.cloudinary.com/v1_1/mercadozy/upload', {
        method: 'POST',
        body: fileData
      });
      const uploadData = await uploadRes.json();

      // Crear producto
      await axios.post('/api/products', {
        ...formData,
        file_url: uploadData.secure_url,
        tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
      });

      alert('¡Producto subido! Ahora es visible en Mercadozy.');
    } catch (err) {
      alert('Error al subir el producto');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Sube tu producto imposible</h2>
      <p className="text-indigo-600 mb-6">¿Script, IA, escaneo 3D o algo nunca visto? ¡Este es tu lugar!</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Título del producto"
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          required
        />
        <textarea
          placeholder="Descripción (¿qué hace? ¿para quién?)"
          className="w-full p-3 border border-gray-300 rounded-lg h-32"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            step="0.01"
            placeholder="Precio en USD (opcional)"
            className="p-3 border border-gray-300 rounded-lg"
            value={formData.price_usd}
            onChange={(e) => setFormData({...formData, price_usd: e.target.value})}
          />
          <input
            type="number"
            step="0.01"
            placeholder="Precio en USDT (opcional)"
            className="p-3 border border-gray-300 rounded-lg"
            value={formData.price_usdt}
            onChange={(e) => setFormData({...formData, price_usdt: e.target.value})}
          />
        </div>
        <select
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
        >
          {CATEGORIES.map(cat => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Etiquetas (separadas por comas): script, IA, automatización"
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.tags}
          onChange={(e) => setFormData({...formData, tags: e.target.value})}
        />
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <input
            type="file"
            accept=".zip,.pdf,.js,.py,.glb,.gltf,.obj"
            onChange={(e) => setFile(e.target.files[0])}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            {file ? file.name : 'Sube tu archivo (máx. 100 MB)'}
          </label>
          <p className="text-sm text-gray-500 mt-2">
            Formatos: .zip, .pdf, .js, .py, .glb, .gltf, .obj
          </p>
        </div>
        <button
          type="submit"
          disabled={uploading || !file}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium disabled:opacity-50"
        >
          {uploading ? 'Subiendo...' : 'Publicar producto'}
        </button>
      </form>
    </div>
  );
}