"use client";
import { motion } from 'motion/react';
import { Heart, Award, Sparkles } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Heart,
      title: 'Pasja',
      description: 'Każdy deser tworzony jest z miłością i zaangażowaniem',
    },
    {
      icon: Award,
      title: 'Doświadczenie',
      description: 'Lata pracy w branży cukierniczej i ciągłe doskonalenie umiejętności',
    },
    {
      icon: Sparkles,
      title: 'Najwyższa jakość',
      description: 'Tylko naturalne produkty i składniki wysokiej jakości',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  return (
    <section id="about" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Animated background element */}
      <motion.div
        className="absolute top-10 right-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-30"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" as const }}
            className="text-4xl md:text-5xl lg:text-6xl tracking-[0.2em] text-neutral-800 mb-6 uppercase"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 200 }}
          >
            O Pracowni
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, type: "spring" as const }}
            className="w-24 h-px bg-amber-700 mx-auto mb-8"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
          >
            Każdy element deseru, tortu powstaje w mojej pracowni od podstaw z naturalnych produktów,
            wysokiej jakości oraz co najważniejsze nieprzetworzonych. Zapraszam Cię do świata słodkich kreacji,
            gdzie tradycja spotyka się z nowoczesnością.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className="text-center group"
            >
              <motion.div 
                className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-amber-700 mb-6 relative"
                whileHover={{ 
                  rotate: 360,
                  backgroundColor: '#b45309',
                  borderColor: '#b45309',
                  transition: { duration: 0.6 }
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon size={32} className="text-amber-700 group-hover:text-white transition-colors duration-300" />
                </motion.div>

                {/* Pulse effect */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-amber-700"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>

              <motion.h3 
                className="text-xl md:text-2xl text-neutral-800 mb-4 tracking-wider uppercase"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                whileHover={{ color: '#b45309' }}
              >
                {feature.title}
              </motion.h3>
              <motion.p 
                className="text-neutral-600 leading-relaxed"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
              >
                {feature.description}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
