import { useState } from 'react';
import axios from 'axios';

const LATAM_COUNTRIES = [
  'MX', 'CO', 'AR', 'CL', 'PE', 'VE', 'EC', 'BO', 'PY', 'UY', 'CR', 'PA', 'DO', 'GT', 'SV', 'HN', 'NI', 'CU', 'US', 'ES'
];

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    country: 'MX',
    user_type: 'creator'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/register', formData);
      alert('¡Registro exitoso! Ahora inicia sesión.');
    } catch (err) {
      alert('Error en el registro');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white rounded-xl shadow-md">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Mercadozy
        </h1>
        <p className="text-gray-600">¿Eres un creador loco? Únete y vende lo imposible.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Nombre"
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <select
          className="w-full p-3 border border-gray-300 rounded-lg"
          value={formData.country}
          onChange={(e) => setFormData({...formData, country: e.target.value})}
        >
          {LATAM_COUNTRIES.map(code => (
            <option key={code} value={code}>{code}</option>
          ))}
        </select>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="role"
              checked={formData.user_type === 'creator'}
              onChange={() => setFormData({...formData, user_type: 'creator'})}
              className="mr-2"
            />
            Creador
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="role"
              checked={formData.user_type === 'buyer'}
              onChange={() => setFormData({...formData, user_type: 'buyer'})}
              className="mr-2"
            />
            Comprador
          </label>
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium"
        >
          Registrarse
        </button>
      </form>
    </div>
  );
}