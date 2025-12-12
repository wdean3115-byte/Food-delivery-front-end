import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Plus, Minus, Check, Truck } from 'lucide-react';
import Logo2 from './Logo2';
import Mappin from './Mappin';
import Chevron from './Chevronicon';
import Footer from '@/app/UserHomepage/Footer';



const UserHomePage = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All dishes');
  const [showCart, setShowCart] = useState(false);
  const [notification, setNotification] = useState(null);
  
  
  const SHIPPING_FEE = 5.00; 
  const [deliveryAddress, setDeliveryAddress] = useState('');
  
  const [formData, setFormData] = useState({
      name: '',
      price: '',
      description: '',
      image: '',
      category: ''
    });

  const categories = [
    'All dishes',
    'Main Course',
    'Appetizers',
    'Desserts',
    'Beverages',
    'Salads',
    'Brunch',
    'Fish & sea foods',
    'Side dish',

  ];

  const foodItems = [
    { id: 1, name: 'Grilled Salmon', price: 24.99, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', category: 'Main Course', description: 'Fresh Atlantic salmon with herbs' },
    { id: 2, name: 'Caesar Salad', price: 12.99, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400', category: 'Salads', description: 'Classic caesar with parmesan' },
    { id: 3, name: 'Beef Steak', price: 32.99, image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400', category: 'Main Course', description: 'Premium cut with sides' },
    { id: 4, name: 'Pasta Carbonara', price: 18.99, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400', category: 'Main Course', description: 'Creamy Italian pasta' },
    { id: 5, name: 'Spring Rolls', price: 8.99, image: 'https://images.unsplash.com/photo-1594007652370-f6d6c9e28a46?w=400', category: 'Appetizers', description: 'Crispy vegetable rolls' },
    { id: 6, name: 'Chocolate Cake', price: 9.99, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', category: 'Desserts', description: 'Rich chocolate layers' },
    { id: 7, name: 'Greek Salad', price: 11.99, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400', category: 'Salads', description: 'Fresh Mediterranean mix' },
    { id: 8, name: 'Chicken Wings', price: 14.99, image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400', category: 'Appetizers', description: 'Spicy buffalo wings' },
    { id: 9, name: 'Tiramisu', price: 10.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', category: 'Desserts', description: 'Classic Italian dessert' },
    { id: 10, name: 'Fresh Juice', price: 5.99, image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400', category: 'Beverages', description: 'Freshly squeezed orange' },
    { id: 11, name: 'Smoothie Bowl', price: 13.99, image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400', category: 'Desserts', description: 'Acai berry blend' },
    { id: 12, name: 'Margherita Pizza', price: 16.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', category: 'Main Course', description: 'Classic tomato and mozzarella' },
  ];

  const filteredItems = foodItems.filter(item => {
    return selectedCategory === 'All dishes' || item.category === selectedCategory;
  });

  const showNotification = (item) => {
    setNotification(item);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    showNotification(item);
  };

  const removeFromCart = (itemId) => {
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    if (existingItem.quantity === 1) {
      setCart(cart.filter(cartItem => cartItem.id !== itemId));
    } else {
      setCart(cart.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      ));
    }
  };

  // UPDATED: Calculate Subtotal (price of items)
  const getSubtotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // NEW: Calculate Total Price (Subtotal + Shipping Fee)
  const getTotalPrice = () => {
    const subtotal = getSubtotalPrice();
    // Only apply shipping fee if there are items in the cart
    const total = subtotal > 0 ? subtotal + SHIPPING_FEE : 0;
    return total;
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Handler for Delivery Address input
  const handleAddressChange = (e) => {
    setDeliveryAddress(e.target.value);
  };

  return (
    // CHANGE 1: Removed conditional background, reverted to original bg-gray-600
    <div className="min-h-screen bg-gray-600">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
          <div className="bg-white border border-gray-200 rounded-xl shadow-2xl p-4 flex items-center space-x-3 min-w-80">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Added to cart!</p>
              <p className="text-sm text-gray-600">{notification.name}</p>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Navigation Bar - ACTIVATED DELIVERY ADDRESS DISPLAY */}
      <nav className="bg-black border-b border-gray-200 overflow-x-auto sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Logo2/>
              <div className="flex flex-row-col gap-10 items-center pr-9 ">
                <a className="flex-none flex items-center space-x-1 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow cursor-pointer text-sm font-medium"
                >
                    <span className="text-red-600">
                        <Mappin />
                    </span>
                    <span className="text-red-700 hidden sm:inline">Delivery address:</span>
                    <span className="text-gray-700 font-normal truncate max-w-xs">
                        {/* Display deliveryAddress or 'Add Location' placeholder */}
                        <span className='font-semibold'>
                            {deliveryAddress ? deliveryAddress : 'Add Location'}
                        </span>
                    </span>
                    <span className="text-gray-400">
                        <Chevron />
                    </span>
                </a>
                </div>
            </div>


            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
                <User className="w-6 h-6 text-red-700" />
              </button>
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative p-2 hover:bg-gray-100 rounded-full"
              >
                <ShoppingCart className="w-6 h-6 text-gray-600 cursor-pointer" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>


      {/* Category Filters (Unchanged) */}
      <div className="bg-black border-b border-gray-200 sticky top-28 z-30 flex justify-center  ">
        <div className="max-w-7xl mx-auto px-6 py-4 ">
          <div className="flex items-center space-x-3 overflow-x-auto pb-2 ">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-red-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
                 <img
                  src="/BG.png"
                  className="w-full h-full object-cover h-[570px]"
                  />

      {/* Food Grid (Unchanged) */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-bold text-gray-900">${item.price}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-red-500 text-white px-5 py-2 rounded-full hover:bg-red-600 transition-colors font-medium text-sm cursor-pointer"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <>
          <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
              <button
                onClick={() => setShowCart(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            {/* Cart Items List Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">

              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
                  <ShoppingCart className="w-20 h-20 mb-4" />
                  <p className="text-lg">Your cart is empty</p>
                  <p className="text-sm mt-2">Start adding delicious items!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart Items */}
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-red-500 font-bold mt-1">${item.price}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition"
                        >
                          <Minus className="w-4 h-4 cursor-pointer" />
                        </button>
                        <span className="font-bold text-gray-900 w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                        >
                          <Plus className="w-4 h-4 cursor-pointer" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Address and Summary Section (Visible ONLY when cart.length > 0) */}
            {cart.length > 0 && (
              <div className="border-t border-gray-200 p-6 space-y-4">

                {/* Delivery Address Input  */}
                <div className='w-full border border-gray-300 rounded-xl p-3 flex items-center space-x-2 bg-gray-50 mb-4'>
                  
                    <input
                        placeholder='Enter Delivery Address'
                        type='text'
                        value={deliveryAddress}
                        onChange={handleAddressChange}
                        className='w-full bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0'
                    />
                </div>

                {/* Price Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium text-gray-700">Subtotal </span>
                    <span className="text-lg font-semibold text-gray-900">${getSubtotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2 border-gray-100">
                    <div className='flex items-center space-x-1'>
                        
                        <span className="text-lg font-medium text-gray-700">Shipping Fee</span>
                    </div>
                    <span className="text-lg font-semibold text-gray-900">${SHIPPING_FEE.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl font-bold text-red-700">Total</span>
                    <span className="text-3xl font-extrabold text-red-700">${getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>

                <button
                  disabled={!deliveryAddress}
                  className={`w-full py-4 rounded-full font-bold text-lg transition-colors ${
                    deliveryAddress
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Checkout
                </button>
                {/* Display message if address is missing */}
                {!deliveryAddress && (
                    <p className="text-center text-sm text-red-500">Please enter a delivery address to checkout.</p>
                )}
              </div>
            )}
          </div>
        </>
      )}
      <Footer/>
    </div>
  );
};

export default UserHomePage;