"use client";
import { useState } from "react";
import Link from "next/link";

const products = [
  { id: 1, name: "School Uniform", price: 2500, icon: "👔" },
  { id: 2, name: "School Bag", price: 1500, icon: "🎒" },
  { id: 3, name: "Books Set", price: 3000, icon: "📚" },
  { id: 4, name: "Stationery", price: 500, icon: "✏️" },
];

export default function ProductsPage() {
  const [cart, setCart] = useState<number[]>([]);

  const addToCart = (id: number) => {
    setCart([...cart, id]);
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-5xl font-bold">Products</h1>
          <Link 
            href="/cart"
            className="px-6 py-3 bg-yellow-500 rounded-full font-semibold"
          >
            🛒 Cart ({cart.length})
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="glass p-6 rounded-2xl text-center hover:scale-105 transition">
              <div className="text-6xl mb-4">{product.icon}</div>
              <h3 className="text-xl font-bold mb-2">{product.name}</h3>
              <p className="text-yellow-400 text-2xl font-bold mb-4">Rs. {product.price}</p>
              <button 
                onClick={() => addToCart(product.id)}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}