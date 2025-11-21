import React from 'react';
import { motion } from 'framer-motion';

export const Mascot: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <motion.img
      src="/logo.svg"
      alt="UMAI GO logo"
      className={className}
      loading="lazy"
      animate={{ y: [0, -6, 0], rotate: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
    />
  );
};