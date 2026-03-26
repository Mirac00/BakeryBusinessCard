"use client";
import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Facebook, MapPin } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Telefon',
      value: '+48 XXX XXX XXX',
      link: 'tel:+48XXXXXXXXX',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'kontakt@monode.pl',
      link: 'mailto:kontakt@monode.pl',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@monode_pracownia',
      link: 'https://instagram.com',
    },
    {
      icon: Facebook,
      label: 'Facebook',
      value: 'MONODE Pracownia',
      link: 'https://facebook.com',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30, rotateY: -20 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        duration: 0.6,
        type: "spring" as const
      }
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-neutral-50 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 10,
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
            transition={{ duration: 0.8, type: "spring" as const }}
            className="text-4xl md:text-5xl lg:text-6xl tracking-[0.2em] text-neutral-800 mb-6 uppercase"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 200 }}
          >
            Kontakt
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
            Skontaktuj się z nami, aby zamówić swoje wymarzone słodkości
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {contactInfo.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : undefined}
                rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
                className="flex items-start gap-4 p-6 bg-white border border-neutral-200 hover:border-amber-700 transition-all duration-300 group relative overflow-hidden"
                style={{ perspective: 1000 }}
              >
                {/* Background hover effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-50 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4 }}
                />

                <motion.div 
                  className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-amber-700 flex items-center justify-center relative z-10"
                  whileHover={{ 
                    rotate: 360,
                    backgroundColor: '#b45309',
                    borderColor: '#b45309',
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon size={24} className="text-amber-700 group-hover:text-white transition-colors duration-300" />
                </motion.div>

                <div className="flex-1 relative z-10">
                  <motion.h3 
                    className="text-xs text-neutral-500 mb-1 uppercase tracking-wider"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  >
                    {item.label}
                  </motion.h3>
                  <motion.p 
                    className="text-lg text-neutral-800 group-hover:text-amber-700 transition-colors"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.value}
                  </motion.p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, type: "spring" as const }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 15px 40px rgba(180, 83, 9, 0.2)",
            }}
            className="mt-12 p-8 bg-white border-2 border-amber-700 text-center relative overflow-hidden"
          >
            {/* Animated corner decorations */}
            <motion.div
              className="absolute top-0 left-0 w-20 h-20 bg-amber-700 opacity-10"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-20 h-20 bg-amber-700 opacity-10"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            />

            <motion.div 
              className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-amber-700 mb-6 relative"
              whileHover={{ rotate: 360, backgroundColor: '#b45309' }}
              transition={{ duration: 0.8 }}
            >
              <MapPin size={32} className="text-amber-700" />
              
              {/* Pulse animation */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-amber-700"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}
              />
            </motion.div>

            <motion.h3 
              className="text-2xl text-neutral-800 mb-3 tracking-wider uppercase"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
              whileHover={{ color: '#b45309', scale: 1.05 }}
            >
              Odwiedź nas
            </motion.h3>
            <p 
              className="text-lg text-neutral-700 leading-relaxed"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
            >
              Pracownia Cukiernicza Sylwii Bały<br />
              <span className="text-neutral-500">Adres do uzupełnienia</span>
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <motion.p 
              className="text-neutral-600 mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Zapraszam do kontaktu w celu ustalenia szczegółów zamówienia
            </motion.p>
            <motion.a
              href="mailto:kontakt@monode.pl"
              whileHover={{ 
                scale: 1.1,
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
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Mail size={18} />
              </motion.div>
              <span>Napisz do nas</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
