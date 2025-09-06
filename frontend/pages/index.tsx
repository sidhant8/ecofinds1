import { useState } from 'react'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Search, Leaf, Heart, Users, TrendingUp, Shield, Menu, X } from 'lucide-react'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-eco-600" />,
      title: 'Sustainable Shopping',
      description: 'Give items a second life and reduce environmental impact'
    },
    {
      icon: <Heart className="w-8 h-8 text-eco-600" />,
      title: 'Community Driven',
      description: 'Connect with like-minded people who care about the planet'
    },
    {
      icon: <Shield className="w-8 h-8 text-eco-600" />,
      title: 'Safe & Secure',
      description: 'Verified users and secure transactions for peace of mind'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-eco-600" />,
      title: 'Eco-Score Tracking',
      description: 'Track your environmental impact with our eco-scoring system'
    }
  ]

  const categories = [
    { name: 'Electronics', icon: '📱', count: '1,234 items' },
    { name: 'Clothing', icon: '👕', count: '2,567 items' },
    { name: 'Furniture', icon: '🪑', count: '890 items' },
    { name: 'Books', icon: '📚', count: '3,456 items' },
    { name: 'Sports', icon: '⚽', count: '567 items' },
    { name: 'Home & Garden', icon: '🏠', count: '1,123 items' }
  ]

  return (
    <>
      <Head>
        <title>EcoFinds - Sustainable Second-Hand Marketplace</title>
        <meta name="description" content="Buy, sell, and donate second-hand items sustainably. Reduce waste, save money, and help the planet." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-eco-50 to-white">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Leaf className="w-8 h-8 text-eco-600" />
                <span className="ml-2 text-2xl font-bold text-gradient">EcoFinds</span>
              </div>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-700 hover:text-eco-600 transition-colors">Browse</a>
                <a href="#" className="text-gray-700 hover:text-eco-600 transition-colors">Sell</a>
                <a href="#" className="text-gray-700 hover:text-eco-600 transition-colors">Donate</a>
                <a href="#" className="text-gray-700 hover:text-eco-600 transition-colors">About</a>
              </nav>
              
              <div className="flex items-center space-x-4">
                <button className="btn btn-outline">Sign In</button>
                <button className="btn btn-primary">Get Started</button>
                
                {/* Mobile menu button */}
                <button 
                  className="md:hidden p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
            
            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden border-t border-gray-200">
                <div className="px-2 pt-2 pb-3 space-y-1">
                  <a href="#" className="block px-3 py-2 text-gray-700 hover:text-eco-600 hover:bg-gray-50 rounded-md">Browse</a>
                  <a href="#" className="block px-3 py-2 text-gray-700 hover:text-eco-600 hover:bg-gray-50 rounded-md">Sell</a>
                  <a href="#" className="block px-3 py-2 text-gray-700 hover:text-eco-600 hover:bg-gray-50 rounded-md">Donate</a>
                  <a href="#" className="block px-3 py-2 text-gray-700 hover:text-eco-600 hover:bg-gray-50 rounded-md">About</a>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
              >
                Give Items a
                <span className="text-gradient"> Second Life</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
              >
                Buy, sell, and donate second-hand items sustainably. Reduce waste, save money, 
                and help build a more sustainable future for our planet.
              </motion.p>
              
              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="max-w-2xl mx-auto mb-12"
              >
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search for items, categories, or locations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-eco-500 focus:border-transparent shadow-lg"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 btn btn-primary px-6 py-2">
                    Search
                  </button>
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-eco-600">10K+</div>
                  <div className="text-gray-600">Items Saved</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-eco-600">5K+</div>
                  <div className="text-gray-600">Happy Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-eco-600">50T</div>
                  <div className="text-gray-600">CO2 Saved</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose EcoFinds?</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We're building more than just a marketplace - we're creating a sustainable community.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
              <p className="text-xl text-gray-600">Find exactly what you're looking for</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.count}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-eco-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-eco-100 mb-8 max-w-2xl mx-auto">
              Join thousands of eco-conscious individuals who are already making a positive impact on our planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn bg-white text-eco-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Start Selling
              </button>
              <button className="btn border-2 border-white text-white hover:bg-white hover:text-eco-600 px-8 py-3 text-lg">
                Browse Items
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <Leaf className="w-6 h-6 text-eco-400" />
                  <span className="ml-2 text-xl font-bold">EcoFinds</span>
                </div>
                <p className="text-gray-400">
                  Building a sustainable future, one second-hand item at a time.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Marketplace</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Browse Items</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Sell Items</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Donate Items</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Categories</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Community</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Connect</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 EcoFinds. All rights reserved. Made with 🌱 for the planet.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
