import { motion } from 'framer-motion';
import { YoutubeIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../components/CustomSVGs';
import LandingNavbar from '../components/LandingNavbar';
import UIPreviewCard from '../components/UIPreviewCard';

const ExactLandingPage = () => {
  const socialIcons = [
    { Icon: YoutubeIcon, color: 'hover:text-red-600', label: 'YouTube' },
    { Icon: InstagramIcon, color: 'hover:text-pink-600', label: 'Instagram' },
    { Icon: LinkedinIcon, color: 'hover:text-blue-600', label: 'LinkedIn' },
    { Icon: TwitterIcon, color: 'hover:text-black', label: 'Twitter' }
  ];

  const uiCards = [
    {
      type: 'shorts',
      title: 'AI Shorts',
      description: 'Create viral short videos',
      position: 'top-20 left-10 md:left-20',
      delay: 0.2
    },
    {
      type: 'captions',
      title: 'AI Captions',
      description: 'Generate engaging captions',
      position: 'top-40 right-10 md:right-20',
      delay: 0.4
    },
    {
      type: 'templates',
      title: 'AI Templates',
      description: 'Professional templates',
      position: 'bottom-40 left-10 md:left-20',
      delay: 0.6
    },
    {
      type: 'video',
      title: 'AI Video Tools',
      description: 'Advanced video editing',
      position: 'bottom-20 right-10 md:right-20',
      delay: 0.8
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #8B5CF6 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #EC4899 2px, transparent 2px),
                           radial-gradient(circle at 50% 10%, #3B82F6 1px, transparent 1px),
                           radial-gradient(circle at 80% 50%, #10B981 2px, transparent 2px)`,
          backgroundSize: '60px 60px, 80px 80px, 40px 40px, 100px 100px'
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-pink-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>

      {/* Navbar */}
      <LandingNavbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Floating UI Cards */}
          {uiCards.map((card, index) => (
            <div key={index} className={`hidden lg:block ${card.position}`}>
              <UIPreviewCard {...card} />
            </div>
          ))}

          {/* Main Content */}
          <motion.div 
            className="text-center max-w-5xl mx-auto relative z-20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg border border-purple-100"
            >
              <div className="flex -space-x-2">
                <div className="w-6 h-6 bg-purple-500 rounded-full border-2 border-white"></div>
                <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white"></div>
                <div className="w-6 h-6 bg-pink-500 rounded-full border-2 border-white"></div>
              </div>
              <span className="text-gray-700">Trusted by 10,000+ users worldwide</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="block">World's First</span>
              <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                AI-Powered Social Media
              </span>
              <span className="block">Co-Pilot</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p 
              className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Create professional resumes and social media content with artificial intelligence in minutes. 
              Stand out from the crowd with AI-powered optimization.
            </motion.p>

            {/* Stats Row */}
            <motion.div 
              className="flex flex-wrap justify-center items-center gap-8 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-semibold">10K+ Users</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-semibold">95% Success Rate</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-semibold">AI-Powered</span>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-16"
            >
              <motion.button
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(147, 51, 234, 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Get Started for Free</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
              
              <p className="text-sm text-gray-500 mt-4">No credit card required • 14-day free trial</p>
            </motion.div>

            {/* Social Media Icons */}
            <motion.div 
              className="flex justify-center items-center space-x-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              {socialIcons.map(({ Icon, color, label }, index) => (
                <motion.a
                  key={label}
                  href="#"
                  className={`text-gray-400 ${color} transition-all duration-300`}
                  whileHover={{ 
                    scale: 1.3, 
                    rotate: [0, -10, 10, 0],
                    transition: { duration: 0.5 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  title={label}
                >
                  <Icon width={28} height={28} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
};

export default ExactLandingPage;
