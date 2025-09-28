import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ProductView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`/api/products/${id}`);
      setProduct(res.data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div className="text-center mt-20">Cargando...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-12 p-6 bg-white rounded-xl shadow-md">
      <div className="flex justify-between items-start">
        <div>
          <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
            {product.category_label}
          </span>
          <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
          <p className="text-gray-600 mt-2">{product.description}</p>
        </div>
        <div className="text-right">
          {product.price_usdt && <p className="text-2xl font-bold text-indigo-600">{product.price_usdt} USDT</p>}
          {product.price_usd && <p className="text-2xl font-bold text-indigo-600">${product.price_usd} USD</p>}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-medium text-gray-700 mb-2">Etiquetas:</h3>
        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag, i) => (
            <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <a
          href={product.file_url}
          className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium"
        >
          Comprar ahora
        </a>
        <p className="text-sm text-gray-500 mt-2">
          Descarga instantánea tras confirmar pago
        </p>
      </div>
    </div>
  );
}