import { motion } from 'framer-motion'
import SectionWrapper from "./hoc/SectionWrapper"
import { slideIn, textVariant } from '../utils/motion'
import { styles } from '../styles'
import { experiences } from '../contansts'
import TimelineStep from './TimelineStep'
import { useState } from 'react'

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={textVariant()}
        className="text-center mb-24 relative"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <p className={`${styles.sectionSubText} text-pink-300`}>Career Timeline</p>
          <h1 className={`${styles.sectionHeadText} text-5xl md:text-6xl font-bold mb-6`}>
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Journey</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Follow my path through innovation, challenges, and growth in the tech industry
          </p>
          
          <div className="relative w-48 h-1 mx-auto mt-8">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-[shimmer_2s_infinite]"></div>
            <div className="absolute inset-0 bg-gray-800 rounded-full"></div>
          </div>
        </div>
      </motion.div>

      <div className="relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="space-y-24 lg:space-y-32">
          {experiences.map((experience, index) => (
            <TimelineStep
              key={index}
              experience={experience}
              index={index}
              total={experiences.length}
              isActive={index === activeIndex}
              onClick={setActiveIndex}
            />
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-20">
          {experiences.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex 
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 w-12' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
              aria-label={`Go to experience ${index + 1}`}
            />
          ))}
        </div>

        
      </div>

      <motion.div
        variants={slideIn("up", "tween", 0.5, 1)}
        className="mt-24 p-8 rounded-2xl bg-gradient-to-r from-gray-900/50 to-gray-950/50 border border-gray-800 backdrop-blur-sm"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              {experiences.length}+
            </div>
            <div className="text-gray-400 text-sm mt-2">Roles</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              {experiences.reduce((acc, exp) => acc + (exp.points?.length || 0), 0)}+
            </div>
            <div className="text-gray-400 text-sm mt-2">Achievements</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              {new Date().getFullYear() - new Date(experiences[experiences.length - 1].date.split('-')[0]).getFullYear()}+
            </div>
            <div className="text-gray-400 text-sm mt-2">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              {experiences.reduce((acc, exp) => acc + (exp.technologies?.length || 0), 0)}+
            </div>
            <div className="text-gray-400 text-sm mt-2">Technologies</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Experience, 'work')