import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const FloatingElement = ({ children, delay, duration = 3, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: {
          delay,
          duration: 0.5,
          type: "spring",
          stiffness: 100
        }
      }}
      className={className}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="bg-white rounded-xl shadow-xl p-4 border border-gray-100"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

FloatingElement.propTypes = {
  children: PropTypes.node.isRequired,
  delay: PropTypes.number,
  duration: PropTypes.number,
  className: PropTypes.string
};

export default FloatingElement;
