import { motion } from 'framer-motion'
import SectionWrapper from "./hoc/SectionWrapper"
import { fadeIn, staggerContainer, textVariant } from '../utils/motion'
import { styles } from '../styles'
import { projects } from '../contansts'
import ProjectCard from './ProjectCard'

const Work = () => {
    return(
        <motion.div
            variants={staggerContainer()}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            >
            <motion.div variants={textVariant()}>
                <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                >
                <p className={`${styles.sectionSubText}`}>My work</p>
                <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
                </motion.div>
            </motion.div>

            <motion.div className='w-full flex'>
                <motion.p
                variants={fadeIn("", "", 0.1, 1)}
                className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                >
                Following projects showcases my skills and experience through
                real-world examples of my work. Each project is briefly described with
                links to code repositories and live demos in it. It reflects my
                ability to solve complex problems, work with different technologies,
                and manage projects effectively.
                </motion.p>
            </motion.div>

            <motion.div 
                className='mt-20 flex flex-wrap gap-7 justify-center'
                variants={staggerContainer()}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
            >
                {projects.map((project, index) => (
                <motion.div
                    key={`project-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                    duration: 0.5,
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                    }}
                    viewport={{ once: true }}
                >
                    <ProjectCard index={index} {...project} />
                </motion.div>
                ))}
            </motion.div>

            <motion.div 
                className="absolute -z-10 w-full h-full top-0 left-0 overflow-hidden pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.1 }}
                transition={{ duration: 1 }}
            >
                {[...Array(4)].map((_, i) => (
                <motion.div
                    key={i}
                        className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{
                        left: `${20 + i * 30}%`,
                        top: `${30 + i * 20}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, 10, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                    }}
                />
                ))}
                </motion.div>
            </motion.div>
    )

}



export default SectionWrapper(Work, 'myWorks')
