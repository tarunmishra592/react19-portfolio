import { motion } from 'framer-motion'
import { fadeIn } from '../utils/motion'
import { FiAward, FiCalendar, FiChevronRight, FiCode, FiMapPin } from "react-icons/fi";

const TimelineStep = ({ experience, index, isActive, onClick }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.15, 0.75)}
      className={`relative cursor-pointer group ${isEven ? 'lg:pl-12' : 'lg:pr-12'}`}
      onClick={() => onClick(index)}
    >
      <div className="hidden lg:block absolute top-0 bottom-0 w-1 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-800 left-1/2 transform -translate-x-1/2"></div>
      
      <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
        <div className="relative">
          <div className={`absolute inset-0 rounded-full ${
            isActive 
              ? 'bg-gradient-to-r from-pink-500 to-purple-500 animate-pulse' 
              : 'bg-gradient-to-r from-gray-700 to-gray-600'
          } blur-md opacity-70 group-hover:opacity-100 transition-all duration-300`}></div>
          
          <div className={`relative w-16 h-16 rounded-full ${
            isActive 
              ? 'bg-gradient-to-br from-pink-600 to-purple-600' 
              : 'bg-gradient-to-br from-gray-800 to-gray-700'
          } border-2 ${
            isActive ? 'border-white' : 'border-gray-600 group-hover:border-pink-400'
          } p-0.5 transition-all duration-300 transform group-hover:scale-110`}>
            
            <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
              <img
                src={experience.icon}
                alt={experience.company_name}
                className="w-8 h-8 object-contain filter group-hover:brightness-125 transition-all"
              />
            </div>
            
            {isActive && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center border-2 border-gray-900">
                <FiAward className="w-3 h-3 text-gray-900" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`absolute top-6 ${
        isEven ? 'lg:left-0 lg:right-auto right-0' : 'lg:right-0 lg:left-auto left-0'
      } z-10`}>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/80 backdrop-blur-sm border border-gray-700">
          <FiCalendar className="w-4 h-4 text-pink-400" />
          <span className="text-sm font-medium text-gray-300">{experience.date}</span>
        </div>
      </div>

      <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        className={`relative mt-12 lg:mt-0 ${
          isEven 
            ? 'lg:pr-8 lg:text-right lg:mr-auto lg:ml-0 lg:max-w-lg' 
            : 'lg:pl-8 lg:text-left lg:ml-auto lg:mr-0 lg:max-w-lg'
        }`}
      >
        <div className="relative">
          <div className={`absolute -inset-0.5 bg-gradient-to-r ${
            isActive 
              ? 'from-pink-600 via-purple-600 to-pink-600' 
              : 'from-gray-700 via-gray-800 to-gray-700'
          } rounded-2xl blur opacity-30 group-hover:opacity-60 transition-all duration-500`}></div>
          
          <div className={`relative bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl p-6 border ${
            isActive ? 'border-pink-500/50' : 'border-gray-800'
          } shadow-2xl group-hover:shadow-pink-500/10 transition-all duration-300`}>
            
            {experience.current && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full text-xs font-bold text-white shadow-lg">
                  CURRENT ROLE
                </div>
              </div>
            )}

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`flex items-center gap-3 ${isEven ? 'lg:flex-row-reverse lg:ml-auto' : ''}`}>
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center border border-gray-700">
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors">
                      {experience.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-pink-400 font-semibold flex items-center gap-1">
                        <FiCode className="w-4 h-4" />
                        {experience.company_name}
                      </span>
                      {experience.location && (
                        <span className="text-gray-400 text-sm flex items-center gap-1">
                          <FiMapPin className="w-3 h-3" />
                          {experience.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm text-gray-300">{experience.type || "Full-time"}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {experience.points.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex items-start gap-3 text-gray-300 ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    isActive ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-gray-600'
                  }`}></div>
                  <span className="group-hover:text-gray-200 transition-colors">{point}</span>
                </motion.li>
              ))}
            </ul>

            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <FiChevronRight className="w-5 h-5 text-white transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 rounded-2xl overflow-hidden -z-10 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-purple-500/20"></div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TimelineStep