import { motion } from 'framer-motion';
import { Youtube, Instagram, Linkedin, Twitter, Play, Video, FileText, Palette, Star, Users, TrendingUp } from 'lucide-react';
import LandingNavbar from '../components/LandingNavbar';
import FloatingElement from '../components/FloatingElement';

const LandingPage = () => {
  const socialIcons = [
    { Icon: Youtube, color: 'hover:text-red-600' },
    { Icon: Instagram, color: 'hover:text-pink-600' },
    { Icon: Linkedin, color: 'hover:text-blue-600' },
    { Icon: Twitter, color: 'hover:text-blue-400' }
  ];

  const floatingCards = [
    {
      icon: Video,
      title: "AI Shorts",
      description: "Create viral short videos",
      position: "top-20 left-10",
      delay: 0.2
    },
    {
      icon: FileText,
      title: "AI Captions",
      description: "Generate engaging captions",
      position: "top-40 right-20",
      delay: 0.4
    },
    {
      icon: Palette,
      title: "AI Templates",
      description: "Professional templates",
      position: "bottom-40 left-20",
      delay: 0.6
    },
    {
      icon: Play,
      title: "AI Video Tools",
      description: "Advanced video editing",
      position: "bottom-20 right-10",
      delay: 0.8
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, purple 2px, transparent 2px),
                           radial-gradient(circle at 80% 80%, blue 2px, transparent 2px),
                           radial-gradient(circle at 40% 20%, purple 1px, transparent 1px)`,
          backgroundSize: '50px 50px, 80px 80px, 30px 30px'
        }} />
      </div>

      {/* Navbar */}
      <LandingNavbar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Floating Elements */}
          {floatingCards.map((card, index) => (
            <div key={index} className={`absolute ${card.position} hidden lg:block`}>
              <FloatingElement delay={card.delay}>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                    <card.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{card.title}</h4>
                    <p className="text-sm text-gray-600">{card.description}</p>
                  </div>
                </div>
              </FloatingElement>
            </div>
          ))}

          {/* Main Content */}
          <motion.div 
            className="text-center max-w-4xl mx-auto relative z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Star className="w-4 h-4" />
              <span>World's First AI-Powered Resume Builder</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                World's First
              </span>
              <br />
              AI-Powered Social Media
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Co-Pilot
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p 
              className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Create professional resumes with artificial intelligence in minutes. 
              Stand out from the crowd with AI-powered content optimization.
            </motion.p>

            {/* Stats */}
            <motion.div 
              className="flex justify-center items-center space-x-8 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-purple-600" />
                <span className="text-gray-700 font-medium">10K+ Users</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700 font-medium">95% Success Rate</span>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-12"
            >
              <motion.button
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(147, 51, 234, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started for Free
              </motion.button>
            </motion.div>

            {/* Social Media Icons */}
            <motion.div 
              className="flex justify-center space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {socialIcons.map(({ Icon, color }, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className={`text-gray-400 ${color} transition-colors duration-200`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
