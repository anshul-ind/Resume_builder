import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { PlayIcon, VideoIcon, FileIcon, PaletteIcon } from './CustomSVGs';

const UIPreviewCard = ({ type, title, description, delay, position }) => {
  const getIcon = () => {
    switch(type) {
      case 'shorts': return <PlayIcon className="w-4 h-4 text-white" />;
      case 'captions': return <FileIcon className="w-4 h-4 text-white" />;
      case 'templates': return <PaletteIcon className="w-4 h-4 text-white" />;
      case 'video': return <VideoIcon className="w-4 h-4 text-white" />;
      default: return <PlayIcon className="w-4 h-4 text-white" />;
    }
  };

  const getGradient = () => {
    switch(type) {
      case 'shorts': return 'from-purple-500 to-pink-500';
      case 'captions': return 'from-blue-500 to-cyan-500';
      case 'templates': return 'from-green-500 to-teal-500';
      case 'video': return 'from-orange-500 to-red-500';
      default: return 'from-purple-500 to-pink-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotate: 0,
        transition: {
          delay,
          duration: 0.5,
          type: "spring",
          stiffness: 200
        }
      }}
      className={`absolute ${position} z-10`}
    >
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="bg-white rounded-2xl shadow-2xl p-4 border border-gray-100 backdrop-blur-lg bg-opacity-90"
      >
        <div className="flex items-center space-x-3">
          <div className={`p-3 bg-gradient-to-r ${getGradient()} rounded-xl shadow-lg`}>
            {getIcon()}
          </div>
          <div>
            <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
            <p className="text-xs text-gray-600 mt-1">{description}</p>
          </div>
        </div>
        
        {/* Mini preview */}
        <div className="mt-3 bg-gray-50 rounded-lg p-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

UIPreviewCard.propTypes = {
  type: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  delay: PropTypes.number.isRequired,
  position: PropTypes.string.isRequired
};

export default UIPreviewCard;
