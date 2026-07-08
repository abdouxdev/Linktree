import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AuroraBackground from '../components/AuroraBackground';
import ThemeToggle from '../components/ThemeToggle';
import OrbitAvatar from '../components/OrbitAvatar';
import SocialBar from '../components/SocialBar';
import LinkButton from '../components/LinkButton';
import QrCode from '../components/QrCode';

const profileData = {
  user: {
    name: 'Yalaoui Ghilas',
    username: 'AbdouGhilas',
    bio: 'Full-stack developer & designer based in Algeria 🇩🇿 — building beautiful things for the web.',
    avatar: '/avatar.jpg',
  },
  links: [
    {
      id: 1,
      title: 'Portfolio Website',
      url: 'https://portfolio-nu-beige-62.vercel.app/',
      description: 'My work & projects — 2026',
      icon: '🌐',
      click_count: 0,
      badge: 'featured',
    },
  ],
  socials: [
    { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/yl_ghilas/' },
    { platform: 'github', label: 'GitHub', url: 'https://github.com/Abdouxdev' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/ghilas-yalaoui-a5a567347' },
    { platform: 'x', label: 'X (Twitter)', url: 'https://x.com/Y_ghilas16' },
    { platform: 'discord', label: 'Discord Server', url: 'https://discord.gg/5jAMx89u' },
    { platform: 'steam', label: 'Steam Profile', url: 'https://s.team/p/jtpv-vrqd/VCNDTGCH' },
    { platform: 'spotify', label: 'Spotify', url: 'https://open.spotify.com/user/31tyz7vcnhpsel5ihtjs23omqfhm?si=51bbae73fa484a40' },
    { platform: 'email', label: 'Email me', url: 'mailto:yalaouighilas0@gmail.com' },
    { platform: 'phone', label: 'Call me', url: 'tel:+213777707072' },
  ],
};

// Name gradient per theme
const nameGradients = {
  '': 'linear-gradient(120deg, #a09696ff 0%, #c4c6d1ff 60%, #eae2ff 100%)',
  'theme-light': 'linear-gradient(120deg, #1e1b4b 0%, #4338ca 60%, #6f7bf7 100%)',
};

export default function PublicProfile() {
  const { user, links, socials } = profileData;
  const [theme, setTheme] = useState(() => document.body.className || '');

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.body.className || '');
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const nameGrad = nameGradients[theme] || nameGradients[''];

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-16 relative">
      <AuroraBackground />
      <ThemeToggle />

      <div className="relative z-[2] w-full max-w-[430px]">
        {/* Hero */}
        <div className="flex flex-col items-center text-center mb-[30px]">
          <OrbitAvatar name="G" status={true} avatarSrc={user.avatar} />

          <motion.h1
            className="font-display italic font-medium text-[clamp(26px,7vw,32px)] tracking-wide m-0 mb-1"
            style={{
              backgroundImage: nameGrad,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: 'transparent',
            }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.14 }}
          >
            {user.name}
          </motion.h1>

          <motion.p
            className="text-[13.5px] text-text-lo max-w-[290px] leading-relaxed m-0 mb-[20px]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.22 }}
          >
            {user.bio}
          </motion.p>

          <SocialBar socials={socials} />
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3 mb-[26px]">
          {links.map((link, i) => (
            <LinkButton key={link.id} link={link} index={i} />
          ))}
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-1"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1], delay: 0.72 }}
        >
          <div className="text-[11px] text-text-lo">
            © 2026 {user.name}. All rights reserved.
          </div>
        </motion.div>
      </div>

      <QrCode url={`https://portfolio-nu-beige-62.vercel.app/`} />
    </div>
  );
}