import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  AlertTriangle,
  AlertCircle,
  Radio,
  Hospital,
  MessageCircle,
  Zap,
  Bell,
  User,
  Settings,
  ChevronDown,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Safe Route', path: '/safe-route', icon: MapPin },
  { label: 'SOS Emergency', path: '/sos', icon: AlertCircle },
  { label: 'Report Scam', path: '/report-scam', icon: AlertTriangle },
  { label: 'Scam Alerts', path: '/scam-alerts', icon: Radio },
  { label: 'Emergency Services', path: '/emergency-services', icon: Hospital },
  { label: 'AI Travel Assistant', path: '/ai-assistant', icon: MessageCircle },
  { label: 'Safety Heatmap', path: '/safety-heatmap', icon: Zap },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'Profile', path: '/profile', icon: User },
  { label: 'Settings', path: '/settings', icon: Settings },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const location = useLocation();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  const sidebarVariants = {
    hidden: { x: -300, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  const menuItemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: 0.05 * i,
        duration: 0.3,
      },
    }),
    hover: {
      x: 8,
      transition: { duration: 0.2 },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/50 md:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
        className={`fixed left-0 top-16 bottom-0 w-64 bg-gradient-to-b from-dark-card to-dark-bg border-r border-dark-border/50 overflow-y-auto z-40 md:translate-x-0 md:animate-none shadow-xl shadow-info/5`}
      >
        <div className="p-6 space-y-2">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <motion.div
                key={item.path}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
                custom={i}
                whileHover="hover"
              >
                <Link to={item.path} onClick={onClose}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start gap-3 transition-all duration-300 ${
                      active
                        ? 'bg-gradient-to-r from-info/30 to-info/10 text-info shadow-lg shadow-info/20 border border-info/30'
                        : 'text-foreground hover:bg-dark-border/50 hover:text-info'
                    }`}
                  >
                    <motion.div
                      animate={active ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <span>{item.label}</span>
                  </Button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.aside>
    </>
  );
}
