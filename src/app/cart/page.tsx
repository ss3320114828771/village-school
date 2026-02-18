export default function CartPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-8">Shopping Cart</h1>
        <div className="glass p-12 rounded-2xl">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-300 mb-6">Your cart is empty</p>
          <a href="/products" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold">
            Continue Shopping
          </a>
        </div>
      </div>
    </div>
  );
}