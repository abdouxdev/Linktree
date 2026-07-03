import { motion } from 'framer-motion';

export default function OrbitAvatar({ name = 'G', status = true, avatarSrc = null }) {
  const nodes = [0, 72, 144, 216, 288];

  return (
    <motion.div
      className="relative w-[132px] h-[132px] mb-[22px]"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.05 }}
    >
      {/* Orbit ring */}
      <div
        className="absolute -inset-4 rounded-full border border-dashed"
        style={{ borderColor: 'rgba(255,255,255,0.16)' }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
        >
          {nodes.map((deg, i) => (
            <span
              key={i}
              className="absolute w-[7px] h-[7px] rounded-full top-1/2 left-1/2"
              style={{
                transform: `rotate(${deg}deg) translateX(80px) rotate(-${deg}deg)`,
                background: i === 1 || i === 3 ? '#a855f7' : '#22d3ee',
                boxShadow: `0 0 8px 1px ${i === 1 || i === 3 ? 'rgba(168,85,247,0.8)' : 'rgba(34,211,238,0.8)'}`,
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Avatar */}
      <div
        className="relative w-[132px] h-[132px] rounded-full flex items-center justify-center overflow-hidden font-display text-[44px] font-medium text-white"
        style={{
          background: avatarSrc ? 'transparent' : 'linear-gradient(150deg, #6f7bf7, #a855f7 60%, #22d3ee 130%)',
          boxShadow: '0 0 0 4px rgba(255,255,255,0.06), 0 18px 40px -12px rgba(111,123,247,0.55)',
        }}
      >
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={name}
            className="w-full h-full object-cover"
            draggable={false}
          />
        ) : (
          <span aria-hidden="true">{name}</span>
        )}
        <div
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.18) inset' }}
        />
        {status && (
          <div
            className="absolute bottom-[6px] right-[6px] w-4 h-4 rounded-full z-10"
            style={{ background: '#34d399', border: '3px solid #060919' }}
            title="Active now"
          />
        )}
      </div>
    </motion.div>
  );
}