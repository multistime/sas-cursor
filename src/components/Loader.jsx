import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  // Блокируем скролл пока показывается лоадер
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[999] bg-white flex items-center justify-center"
    >
      <motion.img
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        src="https://media-manager-c.questera.ai/greta-media/e8a20d61ce5e189741dbdf5021c40acf760cf02ae8e82f38a7384b3be3cc1df7bdb72f29620a64473bb3a57498ddfc26/images/aW1hZ2UvcG5n/3e7c0dcf2412cb2e9a89d84bcf9bee17.png"
        alt="Загрузка..."
        className="h-16 md:h-20 object-contain"
      />
    </motion.div>
  );
};

export default Loader;