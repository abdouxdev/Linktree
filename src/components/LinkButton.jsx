import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

export default function LinkButton({ link, index }) {
  const [count, setCount] = useState(link.click_count || 0);

  const formatCount = (n) => {
    if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'k';
    return n.toString();
  };

  const handleClick = (e) => {
    e.preventDefault();
    setCount((c) => c + 1);
  };

  return (
    <motion.a
      href={link.url}
      onClick={handleClick}
      className="relative flex items-center gap-3.5 px-[18px] py-[15px] rounded-btn text-text-hi cursor-pointer overflow-hidden isolate no-underline"
      style={{
        background: 'var(--glass-bg, rgba(255,255,255,0.055))',
        border: '1px solid var(--glass-border, rgba(255,255,255,0.14))',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.19, 1, 0.22, 1],
        delay: 0.38 + index * 0.06,
      }}
      whileHover={{
        y: -3,
        borderColor: 'rgba(255,255,255,0.28)',
        boxShadow: '0 14px 30px -14px rgba(111,123,247,0.45)',
      }}
      whileTap={{ scale: 0.99, y: -1 }}
    >
      {/* Icon */}
      <span
        className="flex-shrink-0 w-[38px] h-[38px] rounded-[11px] flex items-center justify-center text-[17px]"
        style={{
          background: 'var(--glass-bg, rgba(255,255,255,0.07))',
          border: '1px solid var(--glass-border, rgba(255,255,255,0.14))',
        }}
      >
        {link.icon || '🔗'}
      </span>

      {/* Body */}
      <span className="flex-1 min-w-0">
        <span className="flex items-center gap-2">
          <span className="font-semibold text-[14.5px] tracking-wide">{link.title}</span>
          {link.badge === 'featured' && (
            <span
              className="text-[9.5px] font-bold tracking-wider uppercase px-[7px] py-[2.5px] rounded-full flex-shrink-0"
              style={{
                background: 'rgba(251,191,36,0.16)',
                color: '#fbbf24',
                border: '1px solid rgba(251,191,36,0.35)',
              }}
            >
              Featured
            </span>
          )}
          {link.badge === 'new' && (
            <span
              className="text-[9.5px] font-bold tracking-wider uppercase px-[7px] py-[2.5px] rounded-full flex-shrink-0"
              style={{
                background: 'rgba(34,211,238,0.16)',
                color: '#22d3ee',
                border: '1px solid rgba(34,211,238,0.35)',
              }}
            >
              New
            </span>
          )}
        </span>
        {link.description && (
          <span className="block text-[12.5px] text-text-lo mt-0.5 truncate">{link.description}</span>
        )}
      </span>

      {/* Click count */}
      <span className="flex-shrink-0 text-[11.5px] text-text-lo flex items-center gap-1 tabular-nums">
        <Eye className="w-3 h-3 opacity-70" />
        <motion.span
          key={count}
          initial={{ scale: 1.2, color: '#22d3ee' }}
          animate={{ scale: 1, color: '#9aa4c7' }}
          transition={{ duration: 0.3 }}
        >
          {formatCount(count)}
        </motion.span>
      </span>
    </motion.a>
  );
}