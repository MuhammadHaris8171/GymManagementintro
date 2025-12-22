import React from 'react'
import { BrowserRouter, Routes, Route, NavLink,useNavigate, useLocation } from 'react-router-dom'
import FeaturesPage from './Pages/FeaturePage'
import ContactPage from './Pages/ContactPage'
import PricingPage from './Pages/PricingPage'
import AboutPage from './Pages/AboutPage'
import HomePage from './Pages/HomePage'
import { Dumbbell, Menu, X, ArrowRight,Home, Search, AlertCircle } from 'lucide-react';
// Route definitions: path + human-friendly route name + component
const routes = [
  { path: '/', name: 'Home', element: <HomePage /> },
  { path: '/features', name: 'Features', element: <FeaturesPage /> },
  { path: '/pricing', name: 'Pricing', element: <PricingPage /> },
  { path: '/contact', name: 'Contact', element: <ContactPage /> },
  { path: '/about', name: 'About', element: <AboutPage /> },
]


import { useState } from 'react';

function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);



  // Mock active route - replace with your router's active route logic
  const navigate = useNavigate();
const location = useLocation();
const activeRoute = location.pathname;


  const handleNavClick = (path) => {
  navigate(path); // 🔥 ACTUAL NAVIGATION
  setIsMobileMenuOpen(false);
};

  return (
    <header className="sticky top-0 z-50 bg-black backdrop-blur-xl border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('/')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-none">GymManager</span>
              <span className="text-xs text-soft-gray leading-none">Pro Platform</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {routes.map((route) => (
              <li key={route.path}>
                <button
                  onClick={() => handleNavClick(route.path)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                    activeRoute === route.path
                      ? 'bg-gradient-to-r from-power-red to-electric-orange text-white shadow-lg shadow-power-red/30'
                      : 'text-soft-gray hover:text-white hover:bg-steel-gray/50'
                  }`}
                  aria-label={`Navigate to ${route.name}`}
                >
                  {route.name}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-white font-medium hover:text-soft-gray transition-colors">
              Sign In
            </button>
            <button className="group px-6 py-2 bg-gradient-to-r from-power-red to-electric-orange rounded-lg font-semibold text-white shadow-lg shadow-power-red/30 hover:shadow-xl hover:shadow-power-red/40 transition-all flex items-center gap-2">
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white hover:bg-steel-gray/50 rounded-lg transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4 animate-slide-down">
            <ul className="space-y-2">
              {routes.map((route) => (
                <li key={route.path}>
                  <button
                    onClick={() => handleNavClick(route.path)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
                      activeRoute === route.path
                        ? 'bg-gradient-to-r from-power-red to-electric-orange text-white'
                        : 'text-soft-gray hover:text-white hover:bg-steel-gray/50'
                    }`}
                  >
                    {route.name}
                  </button>
                </li>
              ))}
            </ul>
            
            {/* Mobile CTA Buttons */}
            <div className="mt-4 space-y-2">
              <button className="w-full px-4 py-3 text-white font-medium border border-white/10 rounded-lg hover:bg-steel-gray/50 transition-all">
                Sign In
              </button>
              <button className="w-full px-4 py-3 bg-gradient-to-r from-power-red to-electric-orange rounded-lg font-semibold text-white shadow-lg">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
      `}</style>
    </header>
  );
}



function NotFound() {
  const quickLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Features', path: '/features', icon: Search },
    { name: 'Pricing', path: '/pricing', icon: Search },
    { name: 'Contact', path: '/contact', icon: Search }
  ];

  return (
    <div className="min-h-screen bg-deep-charcoal flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl w-full text-center">
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-power-red/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electric-orange/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative">
          {/* Error Icon */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-power-red to-electric-orange flex items-center justify-center animate-bounce-slow">
                <AlertCircle className="w-16 h-16 text-white" />
              </div>
              <div className="absolute inset-0 w-32 h-32 rounded-full bg-gradient-to-br from-power-red to-electric-orange blur-xl opacity-50 animate-pulse"></div>
            </div>
          </div>

          {/* 404 Text */}
          <h1 className="text-8xl sm:text-9xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-power-red via-electric-orange to-power-red">
              404
            </span>
          </h1>

          {/* Error Message */}
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Page Not Found
          </h2>
          
          <p className="text-xl text-soft-gray max-w-2xl mx-auto mb-12 leading-relaxed">
            Oops! The page you're looking for seems to have taken an unexpected rest day. 
            Let's get you back on track.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button 
              onClick={() => window.history.back()}
              className="px-8 py-4 bg-steel-gray/50 backdrop-blur-sm border border-white/10 rounded-lg font-semibold text-white hover:bg-steel-gray hover:border-white/20 transition-all duration-300"
            >
              Go Back
            </button>
            
            <button className="group px-8 py-4 bg-gradient-to-r from-power-red to-electric-orange rounded-lg font-semibold text-white shadow-lg shadow-power-red/30 hover:shadow-xl hover:shadow-power-red/40 transition-all duration-300 flex items-center justify-center gap-2">
              Back to Home
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Quick Links */}
          <div className="max-w-3xl mx-auto">
            <p className="text-soft-gray mb-6 font-medium">Or try one of these pages:</p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  className="p-6 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-power-red/50 transition-all hover:transform hover:-translate-y-1 group"
                >
                  <link.icon className="w-8 h-8 text-power-red mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <div className="text-white font-semibold">{link.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-16 p-6 bg-steel-gray/40 backdrop-blur-xl border border-white/10 rounded-2xl max-w-2xl mx-auto">
            <p className="text-soft-gray">
              <span className="text-white font-semibold">Need help?</span> Our support team is available 24/7 to assist you.
            </p>
            <button className="mt-4 text-cyber-cyan hover:text-electric-orange transition-colors font-medium">
              Contact Support →
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <NavBar />

        <main className="w-full">
          <Routes>
            {routes.map((r) => (
              <Route key={r.path} path={r.path} element={r.element} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
