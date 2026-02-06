import { motion} from 'framer-motion'
import { staggerContainer } from "../../utils/motion"
import { styles } from '../../styles'

const SectionWrapper = (Component, idName) => 
    function HOC(){
        return(
            <motion.div 
                initial='hide' 
                whileInView='show' 
                viewport={{ once: true, amount: 0.25 }}
                className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
                variants={staggerContainer()}>

                <span className='hashed-span' id={idName}>&nbsp;</span>

                <Component/>

            </motion.div>
        )
    }

export default SectionWrapper;