import { AnimatePresence, motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fadeIn, staggerContainer, textVariant } from "../utils/motion";
import {styles} from '../styles'
import { content, statArr, tabs } from "../contansts";
import SectionWrapper from "./hoc/SectionWrapper";

const About = () => {

    const containerRef = useRef()
    const isInView = useInView(containerRef, { once: true, amount: 0.2 })
    const [activeTab, setActiveTab] = useState('about')
    const [isHovered, setIsHovered] = useState(false)
    const controls = useAnimation()


    const scrollToProjects = () => {

    }

    useEffect(() => {

        if(isInView){
            controls.start('visible')
        }

    }, [isInView, controls])


    return(
        <motion.div 
            ref={containerRef} 
            variants={staggerContainer()}
            className="relative overflow-hidden"
            initial="hidden" 
            animate={isInView ? 'show' : 'hide'}>

            <div className="absolute inset-0 overflow-hidden">

                <motion.div 
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: 'liner'
                    }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />


                <motion.div 
                    animate={{
                        x: [0, -100, 0],
                        y: [0, 50, 0]
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: 'liner'
                    }}
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />

            </div>


            <motion.div variants={textVariant()} className="mb-16 text-center">

                    <div className="flex items-center justify-center gap-3 mb-6">
                        <motion.div 
                            animate={{
                                scale: [1, 1.5, 1],
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="h-4 w-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" /> 


                            <p>GET TO KNOW ME</p>


                        <motion.div 
                            animate={{
                                scale: [1, 1.5, 1],
                                rotate: [0, -360],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="h-4 w-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" /> 

                    </div>

                    <div className="relative inline-block">

                            <h2 className={`${styles.sectionHeadText} mb-6`}>
                                About {" "}
                                <span className="relative">
                                    <span className="relative z-10">Me</span>
                                    <motion.span 
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        style={{ originX: 0 }}
                                        className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-pink-500" />
                                </span>
                            </h2>

                    </div>

            </motion.div>


            <motion.div 
                className="max-w-6xl mx-auto mb-12"
                variants={fadeIn('up', 'spring', 0.2, 1)}>

                <div className="flex flex-wrap justify-center gap-4 mb-12">

                            {tabs.map(tab => (
                                <motion.button 
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 
                                    ${activeTab === tab.id 
                                    ? 'text-white bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30' 
                                    : 'text-gray-400 hover:text-white hover:bg-gray-900/50 border border-gray-700/30'
                                    }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    key={tab.id}>

                                    <span className="mr-3">{tab.icon}</span>
                                    {tab.label}
                                    {
                                        activeTab === tab.id && 
                                            <motion.div 
                                            transition={{ type: 'spring', stiffness: '300', damping: 30 }}
                                            className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl -z-10" 
                                            layoutId="activeTab" />
                                    }

                                </motion.button>
                            ))}

                </div>


                <AnimatePresence mode="wait">

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="relative"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        key={activeTab}>
                        
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50" />

                            <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-700/30 rounded-3xl p-10 lg:p-14">

                                <motion.h3 
                                    animate={isHovered ? { x: [0, 10, 0], transition: { duration: 0.5 } } : {}}
                                    className="text-3xl lg:text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                        {content[activeTab].title}
                                </motion.h3>


                                <motion.div
                                    className="mb-10"
                                    animate={isHovered ? { y: -5 } : { y: 0 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <p className="text-gray-300 text-lg lg:text-xl leading-relaxed mb-8">
                                        {content[activeTab].text}
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {content[activeTab].highlights.map((highlight, idx) => (
                                        <motion.div
                                        key={idx}
                                        className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700/30"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ 
                                            x: 5,
                                            borderColor: "rgba(168, 85, 247, 0.3)",
                                            backgroundColor: "rgba(168, 85, 247, 0.1)"
                                        }}
                                        >
                                        <motion.div
                                            className="text-2xl"
                                            animate={isHovered ? { 
                                            rotate: [0, 10, -10, 0],
                                            transition: { duration: 0.5 }
                                            } : {}}
                                        >
                                            {highlight.split(' ')[0]}
                                        </motion.div>
                                            <span className="text-gray-200">{highlight.substring(highlight.indexOf(' ')  + 1)}</span>
                                        </motion.div>
                                    ))}
                                    </div>
                                </motion.div>

                                <motion.div 
                                    variants={staggerContainer()}
                                    initial="hidden"
                                    animate={ isHovered ? 'show' : 'hide' }
                                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                                        {statArr.map((stat) => (
                                            <motion.div 
                                                variants={fadeIn("up", "spring", stat.delay, 0.5)}
                                                className="text-center p-4 bg-gradient-to-b from-gray-800/30 to-transparent rounded-xl"
                                                key={stat.label}>

                                                <motion.div 
                                                    className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
                                                    initial={{ scale: 0 }}
                                                    animate={isHovered ? { 
                                                        scale: [1, 1.2, 1],
                                                        transition: { delay: stat.delay, duration: 0.5 }
                                                    } : { scale: 1 }}>
                                                    {stat.value}
                                                </motion.div>

                                                <div className="text-gray-400 text-sm">{stat.label}</div>

                                            </motion.div>
                                        ))}
                                </motion.div>

                                <div className="flex flex-col sm:flex-row gap-6 items-center justify-between pt-8 border-t border-gray-700/30">

                                        <motion.button 
                                            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold
                                                    hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300
                                                    relative overflow-hidden group"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}>
                                            <span className="relative z-10">Explore My Work</span>
                                            <motion.div 
                                                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                                                initial={{ x: "-100%" }}
                                                whileHover={{ x: "100%" }}
                                                transition={{ duration: 0.5 }} />
                                        </motion.button>


                                        <motion.a 
                                            href="#contact"
                                            className="px-8 py-3 border border-purple-500/30 text-purple-300 rounded-xl font-semibold
                           hover:bg-purple-500/10 hover:border-purple-500/50 transition-all duration-300"
                                            whileHover={{ scale: 1.05, x: 5 }}
                                            whileTap={{ scale: 0.95 }}>
                                            Let's Connect →
                                        </motion.a>

                                </div>

                            </div>

                    </motion.div>

                </AnimatePresence>

            </motion.div>

        </motion.div>
    )
}

export default SectionWrapper(About, 'about');