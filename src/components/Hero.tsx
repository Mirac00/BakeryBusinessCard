"use client";
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        type: "spring" as const,
        stiffness: 100
      }
    })
  };

  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 via-amber-50/30 to-white overflow-hidden"
    >
      {/* Animated Background Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, rgba(217, 168, 101, 0.4) 1px, transparent 0)',
          backgroundSize: '60px 60px'
        }}
      ></motion.div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-amber-200/20 blur-3xl"
        animate={floatingAnimation}
      />
      <motion.div
        className="absolute bottom-32 right-20 w-48 h-48 rounded-full bg-amber-300/20 blur-3xl"
        animate={{
          ...floatingAnimation,
          transition: { ...floatingAnimation.transition, delay: 1 }
        }}
      />

      <motion.div 
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        style={{ y, opacity, scale }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Main Logo Text with letter animation */}
          <div className="mb-6 overflow-hidden">
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl tracking-[0.3em] mb-8 text-neutral-800"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 100 }}
            >
              {"MONODE".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{
                    y: -10,
                    color: "#b45309",
                    transition: { duration: 0.2 }
                  }}
                  className="inline-block"
                  style={{ display: 'inline-block' }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-sm md:text-base lg:text-lg tracking-[0.4em] uppercase text-neutral-600 mb-2"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
            >
              Pracownia Cukiernicza
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="text-xs md:text-sm tracking-[0.3em] uppercase text-amber-700"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}
            >
              Sylwii Bały
            </motion.p>
          </div>

          {/* Decorative Line with animation */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.2, type: "spring" as const }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto mb-12"
          ></motion.div>

          {/* Description with stagger */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="text-base md:text-lg text-neutral-700 mb-12 leading-relaxed max-w-3xl mx-auto"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
          >
            Moja pracownia powstała z absolutnej miłości do wypieków i wyrafinowanych łakoci z gałęzi nowoczesnego cukiernictwa.
            To właśnie tutaj tworzę moje słodkie dzieła wkładając do każdego serce, doświadczenie i pasję.
          </motion.p>

          {/* CTA Button with magnetic effect */}
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            onClick={scrollToAbout}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(180, 83, 9, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-10 py-4 border-2 border-amber-700 text-amber-800 hover:bg-amber-700 hover:text-white transition-all duration-300 uppercase tracking-wider text-sm relative overflow-hidden group"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
          >
            <motion.span
              className="absolute inset-0 bg-amber-700"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
              style={{ zIndex: -1 }}
            />
            <span className="relative z-10">Odkryj więcej</span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown size={18} />
            </motion.div>
          </motion.button>
        </div>
      </motion.div>

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
}
