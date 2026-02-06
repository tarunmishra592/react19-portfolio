import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import SectionWrapper from './hoc/SectionWrapper'
import { fadeIn, slideIn } from "../utils/motion";
import { testimonials } from "../contansts";

import { 
  IoStar,
  IoChevronBack,
  IoChevronForward,
  IoChatbubble,
  IoSparkles
} from 'react-icons/io5';
import { keyPoints } from "../contansts";

const AnimatedPath = ({ delay = 0 }) => {
  const pathRef = useRef(null);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      setPathLength(length);
    }
  }, []);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 400 200"
      fill="none"
    >
      <motion.path
        ref={pathRef}
        d="M20,100 Q200,20 380,100"
        stroke="url(#gradient1)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay, ease: "easeInOut" }}
      />
      <motion.path
        d="M20,150 Q200,80 380,150"
        stroke="url(#gradient2)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: delay + 0.3, ease: "easeInOut" }}
      />
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
  isActive,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  return (
    <motion.div
      ref={cardRef}
      variants={fadeIn("up", "spring", index * 0.1, 0.5)}
      whileHover={{ 
        y: -8,
        transition: { type: "spring", stiffness: 300 }
      }}
      animate={{
        scale: isActive ? 1.03 : 1,
        borderColor: isActive ? "#3B82F6" : "#374151",
      }}
      className={`relative p-8 rounded-2xl cursor-pointer bg-black/30 backdrop-blur-sm
        border transition-all duration-300 overflow-hidden
        ${isActive ? 'shadow-lg shadow-blue-500/20' : 'shadow-md'}
        w-full min-h-[280px] flex flex-col`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            padding: '2px',
            background: 'linear-gradient(90deg, #3B82F6, #8B5CF6, #3B82F6)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
          initial={{ backgroundPosition: "0% 50%" }}
          animate={{ backgroundPosition: "200% 50%" }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      )}

      <div className="relative mb-4">
        <IoChatbubble className="w-8 h-8 text-blue-400" />
        <motion.div
          className="absolute -top-1 -left-1 w-10 h-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="48"
              stroke="url(#quoteGradient)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
            />
          </svg>
        </motion.div>
      </div>

      <p className="text-white text-base leading-relaxed mb-6 flex-1 line-clamp-3">
        "{testimonial}"
      </p>

      <div className="relative pt-4 border-t border-gray-700/50">
        <div className="flex items-center gap-4">
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-transparent"
              style={{
                background: 'linear-gradient(45deg, #3B82F6, #8B5CF6) border-box'
              }}
            >
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover rounded-full p-0.5 bg-black"
              />
            </motion.div>
            
            {isActive && (
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="text-white font-semibold">{name}</h4>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, y: -2 }}
                  >
                    <IoStar className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  </motion.div>
                ))}
              </div>
            </div>
            <p className="text-gray-400 text-sm">{designation}</p>
            <p className="text-blue-400 text-sm font-medium">{company}</p>
          </div>
        </div>

        {isHovered && (
          <motion.div
            className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.5 }}
          />
        )}
      </div>

      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{ x: Math.random() * 100, y: Math.random() * 100, opacity: 0 }}
              animate={{
                x: [null, Math.random() * 100],
                y: [null, Math.random() * 100],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

const Feedbacks = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div ref={containerRef} className="relative overflow-visible py-20">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <AnimatedPath delay={0.2} />
        <AnimatedPath delay={0.5} />
      </div>

      <motion.div
        className="absolute top-1/4 left-10 w-4 h-4 rounded-full bg-blue-500/20"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-6 h-6 rounded-full bg-purple-500/20"
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
      />

      <div className="relative container mx-auto px-4 max-w-7xl">
        <motion.div
          style={{ opacity, scale }}
          className="text-center mb-16 relative"
        >
          <motion.div
            variants={fadeIn("up", "spring", 0.2, 1)}
            className="inline-flex items-center gap-3 mb-4"
          >
            <IoSparkles className="w-5 h-5 text-blue-400" />
            <span className="text-lg text-blue-400 font-semibold tracking-wider">
              TESTIMONIALS
            </span>
            <IoSparkles className="w-5 h-5 text-blue-400" />
          </motion.div>
          
          <motion.h2
            variants={fadeIn("up", "spring", 0.3, 1)}
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
          >
            Client Feedback
          </motion.h2>
          
          <div className="relative inline-block">
            <motion.p
              variants={fadeIn("up", "spring", 0.4, 1)}
              className="text-gray-300 text-lg"
            >
              What our clients say about us
            </motion.p>
            <motion.div
              className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.8 }}
            />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mb-12 relative"
          >
            <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-black/40 backdrop-blur-sm 
              border border-gray-700/50 relative overflow-hidden">
              
              <div className="absolute top-0 left-0 w-20 h-20">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <motion.path
                    d="M0,0 L100,0 L100,100"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </svg>
              </div>
              
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-transparent"
                    style={{
                      background: 'linear-gradient(45deg, #3B82F6, #8B5CF6) border-box'
                    }}>
                    <img
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      className="w-full h-full object-cover rounded-full p-0.5 bg-black"
                    />
                  </div>
                  <motion.div
                    className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <IoChatbubble className="w-4 h-4 text-white" />
                  </motion.div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        {testimonials[activeIndex].name}
                      </h3>
                      <p className="text-blue-400">
                        {testimonials[activeIndex].designation} • {testimonials[activeIndex].company}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.2, y: -2 }}
                        >
                          <IoStar className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <motion.p
                    className="text-gray-200 text-lg italic leading-relaxed border-l-4 border-blue-500 pl-4 py-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    "{testimonials[activeIndex].testimonial}"
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center items-center gap-8 mb-12">
          <motion.button
            whileHover={{ scale: 1.1, x: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="w-12 h-12 rounded-full bg-black/50 border border-gray-700 flex items-center justify-center
              hover:border-blue-500 transition-all group"
          >
            <IoChevronBack className="w-5 h-5 text-gray-400 group-hover:text-blue-400" />
          </motion.button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveIndex(index)}
                className="relative"
              >
                <div className={`w-2 h-2 rounded-full transition-colors ${
                  index === activeIndex 
                    ? 'bg-blue-500' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`} />
                {index === activeIndex && (
                  <motion.div
                    className="absolute inset-0 w-4 h-4 rounded-full border border-blue-500/50 -m-1"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1, x: 3 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="w-12 h-12 rounded-full bg-black/50 border border-gray-700 flex items-center justify-center
              hover:border-blue-500 transition-all group"
          >
            <IoChevronForward className="w-5 h-5 text-gray-400 group-hover:text-blue-400" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {testimonials.map((testimonial, index) => (
            <FeedbackCard
              key={testimonial.name}
              index={index}
              {...testimonial}
              isActive={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <motion.div
          variants={slideIn("up", "spring", 0.8, 1)}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 relative"
        >
          <svg className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 pointer-events-none">
            <motion.line
              x1="0"
              y1="0"
              x2="100%"
              y2="0"
              stroke="url(#statsLine)"
              strokeWidth="1"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1 }}
            />
            <defs>
              <linearGradient id="statsLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>

          {keyPoints.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-black/30 backdrop-blur-sm rounded-xl border border-gray-700/50 relative"
            >
              <motion.div
                className="text-3xl font-bold text-white mb-2"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
              
              <svg className="absolute top-2 right-2 w-6 h-6">
                <motion.circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="#3B82F6"
                  strokeWidth="1"
                  fill="none"
                  strokeDasharray="2,2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "testimonials");