import {motion} from 'framer-motion'
import { useState } from "react"
import Tilt from 'react-parallax-tilt'
import { fadeIn } from '../utils/motion'
import { github } from '../assets'


const ProjectCard = ({ index, name, description, tags, image, source_code_link }) => {
    const [isHovered, setIsHovered] = useState(false)


    return(

    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative"
    >
      <Tilt
        options={{
          max: 15,
          scale: 1.05,
          speed: 300,
          glare: true,
          "max-glare": 0.2,
        }}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full shadow-lg hover:shadow-2xl transition-shadow duration-300'
      >
        <motion.div 
          className='relative w-full h-[230px] overflow-hidden rounded-2xl'
          animate={{
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          <motion.img
            src={image}
            alt='project_image'
            className='w-full h-full object-cover rounded-2xl'
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />

          <motion.div 
            className='absolute inset-0 flex justify-end m-3 card-img_hover'
            animate={{
              opacity: isHovered ? 1 : 0.8,
            }}
          >
            <motion.div
              onClick={() => window.open(source_code_link, "_blank")}
              className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer backdrop-blur-sm'
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                backgroundColor: isHovered ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.6)",
              }}
            >
              <motion.img
                src={github}
                alt='source code'
                className='w-1/2 h-1/2 object-contain'
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <motion.div 
          className='mt-5'
          animate={{
            y: isHovered ? -5 : 0,
          }}
        >
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <motion.p 
            className='mt-2 text-secondary text-[14px]'
            initial={{ opacity: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0.8 }}
          >
            {description}
          </motion.p>
        </motion.div>

        <motion.div 
          className='mt-4 flex flex-wrap gap-2'
          animate={{
            scale: isHovered ? 1.02 : 1,
          }}
        >
          {tags.map((tag, tagIndex) => (
            <motion.p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color} px-3 py-1 rounded-full bg-black/20 backdrop-blur-sm`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: isHovered ? 1.1 : 1
              }}
              transition={{ delay: tagIndex * 0.1 }}
              whileHover={{ 
                scale: 1.2,
                backgroundColor: "rgba(255,255,255,0.1)"
              }}
            >
              #{tag.name}
            </motion.p>
          ))}
        </motion.div>
      </Tilt>
    </motion.div>
    )
}

export default ProjectCard