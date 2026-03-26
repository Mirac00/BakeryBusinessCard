"use client";
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Services() {
  const services = [
    {
      title: 'Monodesery',
      description: 'Eleganckie, indywidualne desery w pojedynczych porcjach. Idealne na przyjęcia, eventy i prezenty.',
      image: 'https://images.unsplash.com/photo-1575824805849-fbf1fe38ddba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZXNzZXJ0JTIwbW9obyUyMHBvcnRpb258ZW58MXx8fHwxNzczNjcyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Torty Nowoczesne',
      description: 'Unikalne, artystyczne torty o nowoczesnym designie. Każdy tort to dzieło sztuki dopasowane do Twojej okazji.',
      image: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZ29sZCUyMGNha2UlMjBwYXN0cnl8ZW58MXx8fHwxNzczNjcyNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Słodkie Stoły',
      description: 'Kompleksowa oprawa słodka na Twoje wydarzenie. Różnorodność mini porcji i deserów w eleganckiej aranżacji.',
      image: 'https://images.unsplash.com/photo-1565548256460-392ca7bd3633?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VldCUyMHRhYmxlJTIwZGVzc2VydCUyMGJ1ZmZldHxlbnwxfHx8fDE3NzM2NzI2NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" as const }}
            className="text-4xl md:text-5xl lg:text-6xl tracking-[0.2em] text-neutral-800 mb-6 uppercase"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 200 }}
          >
            Nasza Oferta
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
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
            Specjalizujemy się w nowoczesnym cukiernictwie łączącym elegancję z wyrafinowanym smakiem
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
          style={{ perspective: 1000 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -15,
                rotateY: 5,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.6 }}
                >
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                {/* Animated overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-amber-700/80 via-amber-700/20 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Content */}
              <motion.div 
                className="p-6 text-center"
                whileHover={{ backgroundColor: 'rgba(217, 168, 101, 0.05)' }}
                transition={{ duration: 0.3 }}
              >
                <motion.h3 
                  className="text-2xl md:text-3xl text-neutral-800 mb-3 tracking-widest uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  whileHover={{ color: '#b45309', scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  {service.title}
                </motion.h3>
                <p 
                  className="text-neutral-600 leading-relaxed"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                >
                  {service.description}
                </p>
              </motion.div>

              {/* Animated border effect */}
              <motion.div
                className="absolute inset-0 border-2 border-transparent group-hover:border-amber-700 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-20 h-20 bg-amber-700"
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
