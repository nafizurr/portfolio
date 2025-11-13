import {motion} from "framer-motion"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const Hero = () => {
    return (
        <motion.section 
        id = "home" className = "hero" 
        initial = {{opacity : 0}}
        animate = {{opacity : 1}}
        transition={{ duration: 0.8, delay: 0.2}}
        >
            <div className = "hero-container">
                <motion.div className="hero-content" variants={staggerContainer} initial = "initial" animate = "animate">
                    <motion.div className = "hero-badge">
                        <span> 👋 Hello, I'm </span>
                    </motion.div>

                    <motion.div>
                        <motion.h1 className = "glitch" variants={fadeInUp} whileHover={{ scale: 1.02 }}> Nafizur </motion.h1>

                        <motion.h2 className="hero-subtitle">Aspiring Software Developer</motion.h2>
                        
                        <motion.p className = "hero-description"> I'm a passionate full-stack Software Engineer 
                          specializing in building innovative, high-performance applications where reliability and scalability are key priorities.
                          My current focus is integrating these skills with AI, Machine Learning, and Deep Learning, 
                          as I actively learn the principles required to deploy the next generation of intelligent features.</motion.p>
                    </motion.div>


                </motion.div>
            </div>
        </motion.section>
    )
} 