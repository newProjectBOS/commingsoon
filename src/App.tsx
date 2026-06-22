import { motion } from 'framer-motion';
import { FiInstagram, FiFacebook } from 'react-icons/fi';

type Social = {
    name: string;
    url: string;
    icon: React.ReactNode;
}

const socials: Record<string, Social> = {
    "instagram": {
        name: "Instagram",
        url: "https://www.instagram.com/grelsites/",
        icon: <FiInstagram />
    },
    "facebook": {
        name: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61590577830014",
        icon: <FiFacebook />
    }
};

export default () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-screen bg-zinc-900 gap-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex flex-col items-center gap-4">
        <motion.img
          src="/logo.png"
          alt="logo"
          className="w-40 h-40 object-cover rounded-full shadow-lg shadow-black/40 border border-zinc-700"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          whileHover={{ scale: 1.1 }}
        />
        <h1 className="text-4xl font-bold text-white text-center">
          COMING SOON 👀
        </h1>
        <p className="text-zinc-400 text-center max-w-md">
          Pracujemy nad czymś świetnym. Wróć tu wkrótce!
        </p>
        <div className="flex gap-4 mt-4">
          {Object.values(socials).map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-white hover:text-zinc-400 transition-colors"
              whileHover={{ scale: 1.2 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};