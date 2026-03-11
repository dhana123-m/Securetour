import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const logoVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: { duration: 0.3 },
    },
  };

  const iconVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
      },
    }),
    hover: {
      scale: 1.15,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.header
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 right-0 bg-dark-bg/95 backdrop-blur-md border-b border-dark-border/50 z-50 shadow-lg shadow-info/5"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            className="w-8 h-8 bg-gradient-to-br from-info via-softaccent to-success rounded-lg flex items-center justify-center shadow-lg shadow-info/30"
          >
            <span className="text-white font-bold text-lg">S</span>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl font-bold text-foreground hidden sm:inline bg-gradient-to-r from-info to-softaccent bg-clip-text text-transparent"
          >
            SecureTour
          </motion.span>
        </Link>

        <div className="flex items-center gap-4">
          <motion.div
            variants={iconVariants}
            initial="hidden"
            animate="visible"
            custom={0}
            whileHover="hover"
          >
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:bg-info/10 hover:text-info transition-colors"
            >
              <Bell className="w-5 h-5" />
            </Button>
          </motion.div>
          <motion.div
            variants={iconVariants}
            initial="hidden"
            animate="visible"
            custom={1}
            whileHover="hover"
          >
            <Link to="/profile">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:bg-info/10 hover:text-info transition-colors"
              >
                <User className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
          <motion.div
            variants={iconVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            whileHover="hover"
          >
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-foreground hover:bg-info/10 hover:text-info transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
