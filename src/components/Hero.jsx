import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { styles } from "../styles";
import { floatingElements, headingArr, roles } from "../contansts";
import HeroAnimation from "./canvas/HeroAnimation";
import HeroCanvas from "./canvas/HeroCanvas";


const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [textIndex, setTextIndex] = useState(0);
  const { scrollY } = useScroll();
  
  const y = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-purple-900"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          backgroundSize: "400% 400%",
        }}
      />

      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-[#e61fb7] to-purple-500 opacity-30"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            x: [null, mousePosition.x * 0.5],
            y: [null, mousePosition.y * 0.5],
            opacity: [0, 0.3, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4,
            delay: element.delay,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            left: element.x,
            top: element.y,
          }}
        />
      ))}

      <motion.div
        className="fixed w-96 h-96 rounded-full bg-gradient-to-r from-[#e61fb7]/20 to-purple-500/10 blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x * 2,
          y: mousePosition.y * 2,
        }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 15,
        }}
      />

      {/* Main content with parallax */}
      <motion.div
        className="absolute inset-0 top-[120px] mx-auto justify-center text-center"
        style={{ y, opacity }}
      >
        <div className={`${styles.paddingX} flex flex-col items-center gap-5`}>
          {/* Animated greeting with staggered letters */}
          <div className="overflow-hidden">
            <motion.h1
              className={`${styles.heroHeadText} text-white mb-4`}
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {headingArr.map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 150,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
              {" "}
              <motion.span
                className="text-[#e61fb7] inline-block"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.4,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                Tarun
              </motion.span>
            </motion.h1>
          </div>

          <div className="h-16 overflow-hidden">
            <motion.div
              animate={{ y: -textIndex * 60 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="flex flex-col"
            >
              {roles.map((role, index) => (
                <p
                  key={index}
                  className={`${styles.heroSubText} text-white-100 h-16 flex items-center justify-center`}
                >
                  I create amazing &nbsp;
                  <span className="text-[#e61fb7] ml-2 font-bold">
                    {role}
                  </span>
                </p>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0"
        animate={{
          x: mousePosition.x * 0.3,
          y: mousePosition.y * 0.3,
        }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
        }}
      >
        <HeroCanvas />
      </motion.div>

      {/* Enhanced scroll indicator */}
      <motion.div
        className="absolute xs:bottom-10 bottom-32 w-full flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <p className="text-gray-400 text-sm tracking-widest">SCROLL DOWN</p>
        <a href="#about">
          <motion.div
            className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 backdrop-blur-sm"
            whileHover={{ scale: 1.1, borderColor: "#e61fb7" }}
            animate={{
              y: [0, 24, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            <motion.div
              animate={{
                y: [0, 24, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-gradient-to-b from-[#e61fb7] to-purple-600"
            />
          </motion.div>
        </a>
      </motion.div>

    </section>
  );
};

export default Hero;