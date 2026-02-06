import { motion } from 'framer-motion'
import SectionWrapper from "./hoc/SectionWrapper"
import { cardVariants, containerVariants, iconVariants, technologies } from './../contansts'
import { useState } from 'react'


const Tech = () => {

    const [activeTech, setActiveTech] = useState(0)

    return(
        <div className="relative">
      <div className="absolute inset-0" />
      
      <div className="relative z-10 py-20">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-4xl font-bold mb-16"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
            Technologies
          </span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 
                   gap-6 max-w-7xl mx-auto px-4"
        >
          {technologies.map((technology, index) => {
          const Icon = technology.icon;
          return(
            <motion.div
              key={technology.name}
              variants={cardVariants}
              whileHover="hover"
              onMouseEnter={() => setActiveTech(index)}
              onMouseLeave={() => setActiveTech(null)}
              onClick={() => setActiveTech(index)}
              className="relative group cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 
                            backdrop-blur-sm rounded-2xl p-5 border border-gray-700/50 
                            shadow-lg hover:shadow-2xl transition-all duration-300
                            hover:border-cyan-500/30 min-h-[180px]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-blue-500/0 to-purple-500/0 
                              rounded-2xl group-hover:from-cyan-500/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 
                              transition-all duration-500" />

                <div className="relative mb-4 flex justify-center">
                  <motion.div
                    variants={iconVariants}
                    animate={activeTech === index ? "active" : "hover"}
                    whileHover="hover"
                    className="relative"
                  >
                    <div className={`absolute inset-0 rounded-full blur-xl transition-all duration-300
                                  ${activeTech === index 
                                    ? 'bg-cyan-500/30 scale-125' 
                                    : 'group-hover:bg-blue-500/20 group-hover:scale-110'}`} />
                    
                    <div className="relative w-16 h-16 flex items-center justify-center 
                                  bg-gradient-to-br from-gray-800 to-gray-900 
                                  rounded-2xl border border-gray-700/50 shadow-inner"
                    >

                      <Icon 
                        size={40} 
                        color={technology.color}
                        className="group-hover:scale-110 transition-transform duration-300"
                      />
                      
                      {activeTech === index && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                        >
                          <div className="absolute inset-1 bg-white rounded-full" />
                        </motion.div>
                      )}
                    </div>

                    {activeTech === index && (
                      <>
                        <motion.div
                          initial={{ y: 0, opacity: 0 }}
                          animate={{ y: -20, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="absolute -top-2 left-1/2 w-1 h-1 bg-cyan-400 rounded-full"
                        />
                        <motion.div
                          initial={{ y: 0, opacity: 0 }}
                          animate={{ y: -15, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="absolute -top-3 left-1/3 w-1 h-1 bg-blue-400 rounded-full"
                        />
                        <motion.div
                          initial={{ y: 0, opacity: 0 }}
                          animate={{ y: -10, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="absolute -top-2 right-1/3 w-1 h-1 bg-purple-400 rounded-full"
                        />
                      </>
                    )}
                  </motion.div>
                </div>

                <div className="text-center">
                  <motion.p
                    animate={{ 
                      color: activeTech === index ? '#22d3ee' : '#cbd5e1',
                      fontWeight: activeTech === index ? '600' : '500'
                    }}
                    className="text-sm font-medium transition-colors duration-300"
                  >
                    {technology.name}
                  </motion.p>
                  
                  <div className="mt-3 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: activeTech === index ? "85%" : "70%" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-xs text-gray-400">
                    <span>Beginner</span>
                    <span>Expert</span>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent 
                                animate-shimmer" />
                </div>
              </div>

              {activeTech === index && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute -top-32 -left-7 right-0 transform z-50
                           w-48 bg-gray-800/90 backdrop-blur-sm rounded-lg p-4 
                           border border-gray-700 shadow-xl"
                >
                  <div className="text-center">
                    <p className="text-sm text-gray-300 mb-2">
                      Proficient with {technology.name}
                    </p>
                    <div className="flex justify-center space-x-1 mb-2">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-2 h-2 bg-cyan-400 rounded-full" />
                      ))}
                      <div className="w-2 h-2 bg-gray-600 rounded-full" />
                    </div>
                    <span className="text-xs text-cyan-300">4/5 stars</span>
                  </div>
                  
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 
                                w-4 h-4 bg-gray-800/90 rotate-45 border-r border-b 
                                border-gray-700" />
                </motion.div>
              )}
            </motion.div>
          )})}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="inline-flex flex-wrap gap-6 justify-center items-center bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                {technologies.length}
              </div>
              <div className="text-sm text-gray-400 mt-1">Technologies</div>
            </div>
            
            <div className="h-8 w-px bg-gradient-to-b from-transparent via-gray-600 to-transparent" />
            
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                4.5
              </div>
              <div className="text-sm text-gray-400 mt-1">Avg. Proficiency</div>
            </div>
            
            <div className="h-8 w-px bg-gradient-to-b from-transparent via-gray-600 to-transparent" />
            
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                3+
              </div>
              <div className="text-sm text-gray-400 mt-1">Years Experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
    )

}

export default SectionWrapper(Tech, '')