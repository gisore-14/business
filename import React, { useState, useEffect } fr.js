import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Truck, Leaf, Award, Phone, Mail, MapPin, Menu, X, User, Lock, MessageCircle, Clock, TrendingUp } from 'lucide-react';

const App = () => {
  const [cartItems, setCartItems] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [currentTime, setCurrentTime] = useState(new Date());

  // Market prices data for Kenyan fruits
  const marketPrices = [
    { fruit: "Mangoes", price: "KSh 80-120/kg", market: "Nairobi", trend: "stable" },
    { fruit: "Avocados", price: "KSh 60-100/piece", market: "Nairobi", trend: "rising" },
    { fruit: "Bananas", price: "KSh 40-70/bunch", market: "Mombasa", trend: "falling" },
    { fruit: "Pineapples", price: "KSh 150-250/piece", market: "Kisumu", trend: "stable" },
    { fruit: "Watermelons", price: "KSh 200-400/piece", market: "Nakuru", trend: "rising" },
    { fruit: "Oranges", price: "KSh 30-50/piece", market: "Eldoret", trend: "stable" }
  ];

  // Kenyan fruits data
  const fruits = [
    {
      id: 1,
      name: "Kenyan Mangoes",
      price: 120,
      image: "https://placehold.co/400x400/ff6b81/ffffff?text=Mangoes",
      rating: 4.8,
      reviews: 156,
      description: "Sweet, juicy Kenyan mangoes from Makueni",
      origin: "Makueni County"
    },
    {
      id: 2,
      name: "Hass Avocados",
      price: 90,
      image: "https://placehold.co/400x400/4ecdc4/ffffff?text=Avocados",
      rating: 4.9,
      reviews: 203,
      description: "Premium Hass avocados from Murang'a",
      origin: "Murang'a County"
    },
    {
      id: 3,
      name: "Pineapples",
      price: 220,
      image: "https://placehold.co/400x400/ffd93d/ffffff?text=Pineapples",
      rating: 4.7,
      reviews: 89,
      description: "Sweet pineapples from Coast region",
      origin: "Coast Province"
    },
    {
      id: 4,
      name: "Watermelons",
      price: 350,
      image: "https://placehold.co/400x400/ff4757/ffffff?text=Watermelon",
      rating: 4.6,
      reviews: 134,
      description: "Large, sweet watermelons from Naivasha",
      origin: "Naivasha"
    },
    {
      id: 5,
      name: "Passion Fruits",
      price: 180,
      image: "https://placehold.co/400x400/6a5acd/ffffff?text=Passion",
      rating: 4.5,
      reviews: 78,
      description: "Tangy passion fruits from Central Kenya",
      origin: "Central Kenya"
    },
    {
      id: 6,
      name: "Bananas",
      price: 60,
      image: "https://placehold.co/400x400/2ed573/ffffff?text=Bananas",
      rating: 4.4,
      reviews: 167,
      description: "Fresh bananas from Western Kenya",
      origin: "Western Kenya"
    }
  ];

  const localMarkets = [
    { name: "Nairobi City Market", location: "Nairobi", contact: "0722123456" },
    { name: "Mombasa Market", location: "Mombasa", contact: "0733234567" },
    { name: "Kisumu Market", location: "Kisumu", contact: "0744345678" },
    { name: "Nakuru Market", location: "Nakuru", contact: "0755456789" },
    { name: "Eldoret Market", location: "Eldoret", contact: "0766567890" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const addToCart = () => {
    setCartItems(cartItems + 1);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple login validation (in real app, this would be API call)
    if (loginForm.email && loginForm.password) {
      setIsLoggedIn(true);
      setShowLogin(false);
      setLoginForm({ email: '', password: '' });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-green-800">FreshFruit KE</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <a href="#home" className="text-green-800 hover:text-green-600 font-medium transition-colors">Home</a>
              <a href="#products" className="text-green-800 hover:text-green-600 font-medium transition-colors">Products</a>
              <a href="#prices" className="text-green-800 hover:text-green-600 font-medium transition-colors">Market Prices</a>
              <a href="#markets" className="text-green-800 hover:text-green-600 font-medium transition-colors">Local Markets</a>
              <a href="#contact" className="text-green-800 hover:text-green-600 font-medium transition-colors">Contact</a>
            </nav>

            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <div className="flex items-center space-x-2">
                  <span className="text-green-800 hidden sm:block">Welcome!</span>
                  <button 
                    onClick={handleLogout}
                    className="text-green-600 hover:text-green-800 font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowLogin(true)}
                  className="text-green-600 hover:text-green-800 font-medium hidden sm:block"
                >
                  Login
                </button>
              )}
              
              <button className="relative p-2 text-green-800 hover:text-green-600 transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>
              
              <button 
                className="p-2 text-green-800 hover:text-green-600 transition-colors"
                onClick={() => setShowAIAssistant(true)}
              >
                <MessageCircle className="h-6 w-6" />
              </button>
              
              {/* Mobile menu button */}
              <button 
                className="md:hidden p-2 text-green-800"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-green-800 font-medium">Home</a>
              <a href="#products" className="block px-3 py-2 text-green-800 font-medium">Products</a>
              <a href="#prices" className="block px-3 py-2 text-green-800 font-medium">Market Prices</a>
              <a href="#markets" className="block px-3 py-2 text-green-800 font-medium">Local Markets</a>
              <a href="#contact" className="block px-3 py-2 text-green-800 font-medium">Contact</a>
              {!isLoggedIn && (
                <button 
                  onClick={() => setShowLogin(true)}
                  className="block px-3 py-2 text-green-800 font-medium text-left"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-green-800">Login to FreshFruit KE</h3>
              <button 
                onClick={() => setShowLogin(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-green-800 font-medium mb-2">Email</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-green-600" />
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-green-800 font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-green-600" />
                  <input
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                Login
              </button>
            </form>
            
            <p className="text-center text-green-600 mt-4">
              Don't have an account? <a href="#" className="text-green-800 font-medium">Sign up</a>
            </p>
          </div>
        </div>
      )}

      {/* AI Assistant Modal */}
      {showAIAssistant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-green-800 flex items-center">
                <MessageCircle className="h-6 w-6 mr-2" />
                Customer Care Assistant
              </h3>
              <button 
                onClick={() => setShowAIAssistant(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-green-800 font-medium">Hello! I'm your FreshFruit KE assistant. How can I help you today?</p>
              </div>
              
              <div className="space-y-2">
                <button className="w-full text-left bg-white border border-green-300 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  Track my order
                </button>
                <button className="w-full text-left bg-white border border-green-300 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  Check product availability
                </button>
                <button className="w-full text-left bg-white border border-green-300 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  Report an issue
                </button>
                <button className="w-full text-left bg-white border border-green-300 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  Get delivery information
                </button>
              </div>
              
              <div className="border-t pt-4">
                <p className="text-green-700 text-sm mb-2">For immediate assistance, call our customer care:</p>
                <a href="tel:0759530642" className="block bg-green-600 text-white text-center py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Call: 0759 530 642
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-6">
            Fresh Kenyan Fruits
            <span className="block text-green-600">Delivered to Your Doorstep</span>
          </h1>
          <p className="text-xl text-green-700 mb-8 max-w-3xl mx-auto">
            Premium quality fruits sourced directly from Kenyan farms. 
            Fresh, affordable, and delivered fast across Kenya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={addToCart}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors shadow-lg"
            >
              Shop Now
            </button>
            <button 
              onClick={() => setShowAIAssistant(true)}
              className="bg-white text-green-600 hover:bg-green-50 font-bold py-3 px-8 rounded-full text-lg transition-colors border-2 border-green-600 flex items-center justify-center"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Talk to Assistant
            </button>
          </div>
        </div>
      </section>

      {/* Live Market Prices Section */}
      <section id="prices" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp className="h-8 w-8 text-green-600 mr-2" />
              <h2 className="text-3xl font-bold text-green-900">Live Market Prices</h2>
            </div>
            <p className="text-green-700 flex items-center justify-center">
              <Clock className="h-4 w-4 mr-2" />
              Last updated: {currentTime.toLocaleTimeString()}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketPrices.map((item, index) => (
              <div key={index} className="border border-green-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-green-900">{item.fruit}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.trend === 'rising' ? 'bg-red-100 text-red-800' :
                    item.trend === 'falling' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {item.trend === 'rising' ? '↑ Rising' : item.trend === 'falling' ? '↓ Falling' : '→ Stable'}
                  </span>
                </div>
                <p className="text-2xl font-bold text-green-600 mb-2">{item.price}</p>
                <p className="text-green-700">Market: {item.market}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-900 mb-4">Our Kenyan Fruits</h2>
            <p className="text-xl text-green-700">Fresh fruits sourced directly from Kenyan farms</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fruits.map((fruit) => (
              <div key={fruit.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <img 
                  src={fruit.image} 
                  alt={fruit.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-green-900">{fruit.name}</h3>
                    <span className="text-2xl font-bold text-green-600">KSh {fruit.price}</span>
                  </div>
                  <p className="text-green-700 mb-2">{fruit.description}</p>
                  <p className="text-sm text-green-600 mb-4">Origin: {fruit.origin}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="ml-1 text-green-800 font-medium">{fruit.rating}</span>
                      <span className="ml-1 text-green-600">({fruit.reviews})</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={addToCart}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Markets Section */}
      <section id="markets" className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-900 mb-4">Connected Local Markets</h2>
            <p className="text-xl text-green-700">We work directly with markets across Kenya</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localMarkets.map((market, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
                <h3 className="text-xl font-bold text-green-900 mb-2">{market.name}</h3>
                <p className="text-green-700 mb-3">📍 {market.location}</p>
                <p className="text-green-600 font-medium">📞 {market.contact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-900 mb-4">Contact Us</h2>
            <p className="text-xl text-green-700">Have questions? We're here to help!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <Phone className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-900 mb-2">Call Us</h3>
              <p className="text-green-700 text-lg font-bold">0759 530 642</p>
              <p className="text-green-600 text-sm">Available 24/7 for inquiries</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <Mail className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-900 mb-2">Email Us</h3>
              <p className="text-green-700">info@freshfruitke.com</p>
              <p className="text-green-600 text-sm">We reply within 2 hours</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <MapPin className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-900 mb-2">Our Location</h3>
              <p className="text-green-700">Nairobi, Kenya</p>
              <p className="text-green-700">Serving all counties</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-green-400" />
                <span className="text-2xl font-bold">FreshFruit KE</span>
              </div>
              <p className="text-green-300 mb-4">
                Bringing the freshest Kenyan fruits to your door with love and care.
              </p>
              <p className="text-green-300 font-bold">📞 0759 530 642</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-300">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#prices" className="hover:text-white transition-colors">Market Prices</a></li>
                <li><a href="#markets" className="hover:text-white transition-colors">Local Markets</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-green-300">
                <li><a href="#" className="hover:text-white transition-colors">Same-day Delivery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bulk Orders</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Corporate Orders</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Farm Partnerships</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Customer Care</h4>
              <button 
                onClick={() => setShowAIAssistant(true)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg mb-2 transition-colors flex items-center justify-center"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                AI Assistant
              </button>
              <a 
                href="tel:0759530642"
                className="block w-full bg-white text-green-800 py-2 px-4 rounded-lg hover:bg-green-50 transition-colors text-center font-medium"
              >
                Call: 0759 530 642
              </a>
            </div>
          </div>
          <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-400">
            <p>&copy; 2024 FreshFruit KE. All rights reserved. Proudly serving Kenya.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
