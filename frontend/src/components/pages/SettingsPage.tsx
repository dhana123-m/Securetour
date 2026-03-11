import { useState } from 'react';
import { Globe, Bell, Lock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    language: 'English',
    notifications: {
      scamAlerts: true,
      sosAlerts: true,
      safetyUpdates: true,
      emailNotifications: false,
    },
    privacy: {
      shareLocation: true,
      shareProfile: false,
      allowMessages: true,
    },
  });

  const handleToggle = (section: string, key: string) => {
    setSettings(prev => {
      const sectionKey = section as keyof typeof prev;
      const currentSection = prev[sectionKey] as Record<string, boolean>;
      return {
        ...prev,
        [section]: {
          ...currentSection,
          [key]: !currentSection[key],
        }
      };
    });
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-[120rem] mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Settings</h1>
            <p className="font-paragraph text-foreground/60">Customize your preferences and security options</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Language Settings */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <Globe className="w-8 h-8 text-info" />
                <h2 className="font-heading text-2xl text-foreground">Language</h2>
              </div>
              <select
                value={settings.language}
                onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                className="w-full h-12 bg-dark-bg border border-dark-border rounded-xl px-4 text-foreground focus:outline-none focus:border-info font-paragraph"
              >
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Chinese</option>
                <option>Japanese</option>
              </select>
            </motion.div>

            {/* Notification Settings */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <Bell className="w-8 h-8 text-info" />
                <h2 className="font-heading text-2xl text-foreground">Notifications</h2>
              </div>
              <div className="space-y-4">
                {Object.entries(settings.notifications).map(([key, value], idx) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center justify-between p-6 bg-dark-bg rounded-xl border border-dark-border/50"
                  >
                    <div className="flex-1">
                      <p className="font-heading text-foreground font-semibold capitalize mb-1">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="font-paragraph text-foreground/60 text-sm">
                        {key === 'scamAlerts' && 'Get notified about scam reports'}
                        {key === 'sosAlerts' && 'Get notified about emergency alerts'}
                        {key === 'safetyUpdates' && 'Get notified about safety updates'}
                        {key === 'emailNotifications' && 'Receive notifications via email'}
                      </p>
                    </div>
                    <motion.button
                      onClick={() => handleToggle('notifications', key)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-14 h-8 rounded-full transition-all flex-shrink-0 ml-4 ${
                        value ? 'bg-success' : 'bg-dark-border'
                      }`}
                    >
                      <motion.div
                        layout
                        className={`w-6 h-6 rounded-full bg-white transition-all ${
                          value ? 'translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Privacy Settings */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <Shield className="w-8 h-8 text-info" />
                <h2 className="font-heading text-2xl text-foreground">Privacy</h2>
              </div>
              <div className="space-y-4">
                {Object.entries(settings.privacy).map(([key, value], idx) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center justify-between p-6 bg-dark-bg rounded-xl border border-dark-border/50"
                  >
                    <div className="flex-1">
                      <p className="font-heading text-foreground font-semibold capitalize mb-1">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="font-paragraph text-foreground/60 text-sm">
                        {key === 'shareLocation' && 'Allow emergency services to access your location'}
                        {key === 'shareProfile' && 'Make your profile visible to other users'}
                        {key === 'allowMessages' && 'Allow other users to send you messages'}
                      </p>
                    </div>
                    <motion.button
                      onClick={() => handleToggle('privacy', key)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-14 h-8 rounded-full transition-all flex-shrink-0 ml-4 ${
                        value ? 'bg-success' : 'bg-dark-border'
                      }`}
                    >
                      <motion.div
                        layout
                        className={`w-6 h-6 rounded-full bg-white transition-all ${
                          value ? 'translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Security Settings */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <Lock className="w-8 h-8 text-info" />
                <h2 className="font-heading text-2xl text-foreground">Security</h2>
              </div>
              <div className="space-y-4">
                {['Change Password', 'Two-Factor Authentication', 'Active Sessions'].map((label, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                  >
                    <Button className="w-full h-12 bg-dark-bg hover:bg-dark-border/50 text-foreground border border-dark-border rounded-xl font-bold justify-start px-6">
                      {label}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Data & Privacy */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
            >
              <h2 className="font-heading text-2xl text-foreground mb-8">Data & Privacy</h2>
              <div className="space-y-4">
                {['Download Your Data', 'Privacy Policy', 'Terms of Service'].map((label, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                  >
                    <Button className="w-full h-12 bg-dark-bg hover:bg-dark-border/50 text-foreground border border-dark-border rounded-xl font-bold justify-start px-6">
                      {label}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Danger Zone */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-danger/20 to-danger/10 border border-danger/30 rounded-2xl p-8"
            >
              <h2 className="font-heading text-2xl text-danger mb-3">Danger Zone</h2>
              <p className="font-paragraph text-foreground/60 mb-6">Irreversible actions</p>
              <Button className="w-full h-12 bg-danger hover:bg-danger/90 text-white rounded-xl font-bold">
                Delete Account
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
