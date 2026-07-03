import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const THEME_GRADIENTS = {
  '': {
    base: `
      radial-gradient(ellipse 80% 50% at 20% -10%, rgba(111,123,247,0.38), transparent 60%),
      radial-gradient(ellipse 70% 50% at 85% 10%,  rgba(168,85,247,0.28),  transparent 60%),
      radial-gradient(ellipse 60% 50% at 50% 100%, rgba(34,211,238,0.18),  transparent 60%),
      linear-gradient(180deg, #060919 0%, #0b1230 55%, #121b45 100%)
    `,
    orb: 'radial-gradient(circle at 30% 30%, rgba(111,123,247,0.22), transparent 45%)',
  },
  'theme-light': {
    base: `
      radial-gradient(ellipse 80% 50% at 20% -10%, rgba(90,103,216,0.18),  transparent 60%),
      radial-gradient(ellipse 70% 50% at 85% 10%,  rgba(147,51,234,0.12),  transparent 60%),
      radial-gradient(ellipse 60% 50% at 50% 100%, rgba(8,145,178,0.10),   transparent 60%),
      linear-gradient(180deg, #f4f1ea 0%, #ece6da 55%, #e3dccb 100%)
    `,
    orb: 'radial-gradient(circle at 30% 30%, rgba(90,103,216,0.12), transparent 45%)',
  },
};

export default function AuroraBackground() {
  const [theme, setTheme] = useState(() => document.body.className || '');

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.body.className || '');
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const g = THEME_GRADIENTS[theme] || THEME_GRADIENTS[''];

  return (
    <motion.div
      key={theme}
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-0" style={{ background: g.base }} />
      <motion.div
        className="absolute -inset-[20%]"
        style={{ background: g.orb }}
        animate={{ x: ['0%', '4%'], y: ['0%', '3%'], rotate: [0, 8] }}
        transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
      />
      <div className="grain" />
    </motion.div>
  );
}