import { motion } from 'framer-motion';

// Extract user ID from Spotify profile URL
const SPOTIFY_USER_ID = '31tyz7vcnhpsel5ihtjs23omqfhm';

export default function MusicEmbed() {
  return (
    <motion.div
      className="rounded-[18px] overflow-hidden mb-[28px]"
      style={{
        background: 'var(--glass-bg, rgba(255,255,255,0.055))',
        border: '1px solid var(--glass-border, rgba(255,255,255,0.14))',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.58 }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 pt-3.5 pb-2">
        {/* Animated equalizer */}
        <div className="flex items-end gap-[3px] h-[18px] flex-shrink-0">
          {[0, 0.18, 0.36, 0.54].map((delay, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-sm"
              style={{
                background: '#1DB954',
                height: ['60%', '100%', '40%', '80%'][i],
                originY: 1,
              }}
              animate={{ scaleY: [0.5, 1, 0.4, 1, 0.5] }}
              transition={{
                duration: 1.4,
                ease: 'easeInOut',
                repeat: Infinity,
                delay,
              }}
            />
          ))}
        </div>
        <div className="flex-1">
          <span className="text-[12px] font-semibold text-text-hi">Spotify Profile</span>
          <span className="block text-[10.5px] text-text-lo">@ghilas · tap to follow</span>
        </div>
        {/* Spotify logo */}
        <svg viewBox="0 0 24 24" fill="#1DB954" className="w-[20px] h-[20px] flex-shrink-0">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
      </div>

      {/* Spotify Embed */}
      <iframe
        title="Spotify Profile"
        src={`https://open.spotify.com/embed/user/${SPOTIFY_USER_ID}?utm_source=generator&theme=0`}
        width="100%"
        height="152"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        style={{ display: 'block', borderRadius: '0 0 18px 18px' }}
      />
    </motion.div>
  );
}