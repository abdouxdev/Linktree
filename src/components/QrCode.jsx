import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode as QrIcon } from 'lucide-react';

export default function QrCode({ url = 'https://linktree-chi-azure.vercel.app/' }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        className="fixed bottom-5 right-5 z-10 w-11 h-11 rounded-[14px] flex items-center justify-center text-text-lo cursor-pointer"
        style={{
          background: 'rgba(255,255,255,0.055)',
          border: '1px solid rgba(255,255,255,0.14)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.06, color: '#fff' }}
        whileTap={{ scale: 0.95 }}
        aria-label="Show QR code for this page"
        aria-expanded={open}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(!open);
          }
        }}
      >
        <QrIcon className="w-[19px] h-[19px]" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-[74px] right-5 z-10 p-3.5 rounded-[18px] flex flex-col items-center gap-2"
            style={{
              background: 'rgba(11,18,48,0.92)',
              border: '1px solid rgba(255,255,255,0.14)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 20px 40px -12px rgba(0,0,0,0.6)',
            }}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(url)}&bgcolor=ffffff&color=0b1230`}
              alt="QR code linking to this page"
              className="w-[120px] h-[120px] rounded-lg bg-white p-1.5"
            />
            <span className="text-[10.5px] text-text-lo">Scan to open on mobile</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}