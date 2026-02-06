import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import SectionWrapper from './hoc/SectionWrapper'
import { fadeIn, slideIn, staggerContainer, textVariant } from '../utils/motion'
import { styles } from '../styles'
import Bird from './canvas/Bird';
import { supabase } from '../lib/supabase';

const contactSchema = z.object({
    name: z.string().min(1, 'Name is required.'),
    email: z.email('Email is required.'),
    message: z.string().min(10, 'Message must be at last 10 characters')
})

const Contact = () => {

    const formRef = useRef()
    const [showSuccess, setShowSuccess] = useState(false)

    const { register, handleSubmit, reset, formState:{ errors, isSubmitting }  } = useForm({ resolver: zodResolver(contactSchema), mode: 'onChange' })


    const onSubmit = async(data) => {

        const { error } = await supabase.from('contact-form').insert([{
            name: data.name,
            email: data.email,
            message: data.message
        }])

        if(error){
            console.log(error)
            return;
        }

        reset()

        setShowSuccess(true)

        setTimeout(() => {
         setShowSuccess(false)
        }, 3000)

    }

    return(
     <motion.div
      variants={staggerContainer()}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden"
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl relative overflow-hidden"
      >
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500 blur-xl opacity-20 animate-blob" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-500 blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-pink-500 blur-xl opacity-20 animate-blob animation-delay-4000" />

        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit(onSubmit)}
          variants={fadeIn("up", "tween", 0.2, 1)}
          className={`mt-12 flex flex-col gap-8 transition-opacity duration-300 ${
            showSuccess ? "opacity-30 pointer-events-none" : "opacity-100"
          }`}
        >
          <label className="flex flex-col">
            <span className="text-white mb-4">Your Name 👋</span>
            <input
              {...register("name")}
              placeholder="What's your good name?"
              className={`bg-tertiary py-4 px-6 rounded-lg border-2 ${
                errors.name ? "border-red-500" : "border-transparent"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-2">
                {errors.name.message}
              </p>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-white mb-4">Your Email 📧</span>
            <input
              {...register("email")}
              placeholder="What's your web address?"
              className={`bg-tertiary py-4 px-6 rounded-lg border-2 ${
                errors.email ? "border-red-500" : "border-transparent"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-white mb-4">Your Message ✍️</span>
            <textarea
              {...register("message")}
              rows={7}
              placeholder="What do you want to say?"
              className={`bg-tertiary py-4 px-6 rounded-lg border-2 ${
                errors.message ? "border-red-500" : "border-transparent"
              }`}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-2">
                {errors.message.message}
              </p>
            )}
          </label>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 py-3 px-8 rounded-xl text-white font-bold w-fit"
          >
            {isSubmitting ? "Sending..." : "Send 🚀"}
          </motion.button>
        </motion.form>

        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex items-center justify-center bg-black/90 rounded-2xl"
            >
              <div className="p-8 rounded-2xl bg-green-500/10 border border-green-500/80 text-center">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-secondary">
                  Thanks — I'll get back to you shortly.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 md:h-[550px] h-[450px] pt-40"
      >
        <Bird />
      </motion.div>
    </motion.div>
    )
}

export default SectionWrapper(Contact, 'contact')