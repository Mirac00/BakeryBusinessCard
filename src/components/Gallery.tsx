"use client";
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

export function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZ29sZCUyMGNha2UlMjBwYXN0cnl8ZW58MXx8fHwxNzczNjcyNjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Elegancki tort',
    },
    {
      src: 'https://images.unsplash.com/photo-1575824805849-fbf1fe38ddba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZXNzZXJ0JTIwbW9ubyUyMHBvcnRpb258ZW58MXx8fHwxNzczNjcyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Monodeser',
    },
    {
      src: 'https://images.unsplash.com/photo-1565548256460-392ca7bd3633?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VldCUyMHRhYmxlJTIwZGVzc2VydCUyMGJ1ZmZldHxlbnwxfHx8fDE3NzM2NzI2NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Słodki stół',
    },
    {
      src: 'https://images.unsplash.com/photo-1765045038226-43d7cd5cfd29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY2FmZSUyMGludGVyaW9yJTIwcGFzdHJ5fGVufDF8fHx8MTc3MzY3MjY2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Pracownia',
    },
    {
      src: 'https://images.unsplash.com/photo-1562663648-008ed8b13f61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGFzdHJ5JTIwY2hlZiUyMGJha2VyeXxlbnwxfHx8fDE3NzM2NzI2Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Artisan pastry',
    },
    {
      src: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwY2FrZSUyMGdvbGR8ZW58MXx8fHwxNzczNjcyNjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Luksusowy tort',
    },
  ];

  return (
    <section id="gallery" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Animated background shapes */}
      <motion.div
        className="absolute bottom-0 left-0 w-72 h-72 bg-amber-100 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 6,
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
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-4xl md:text-5xl lg:text-6xl tracking-[0.2em] text-neutral-800 mb-6 uppercase"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 200 }}
          >
            Galeria
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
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
            Odkryj nasze słodkie kreacje i ciesz się elegancją każdego detalu
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative overflow-hidden shadow-md cursor-pointer"
              style={{ perspective: 1000 }}
            >
              <motion.div 
                className="relative h-80 overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  rotateZ: hoveredIndex === index ? 2 : 0,
                }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  animate={{
                    scale: hoveredIndex === index ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Overlay with gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Text overlay */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ 
                    y: hoveredIndex === index ? 0 : 20,
                    opacity: hoveredIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p 
                    className="text-white text-lg tracking-wider"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  >
                    {image.alt}
                  </p>
                </motion.div>
              </motion.div>

              {/* Animated border */}
              <motion.div
                className="absolute inset-0 border-2 pointer-events-none"
                animate={{
                  borderColor: hoveredIndex === index ? '#b45309' : 'transparent',
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Corner decoration */}
              <motion.div
                className="absolute top-0 left-0 w-16 h-16 bg-amber-700"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: hoveredIndex === index ? 1 : 0,
                  opacity: hoveredIndex === index ? 0.2 : 0
                }}
                transition={{ duration: 0.3 }}
                style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
