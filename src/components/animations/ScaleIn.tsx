import { motion } from 'framer-motion';
import React from 'react';

interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
}

const ScaleIn = ({ children, delay = 0 }: ScaleInProps) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.23, 1, 0.32, 1]
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScaleIn;