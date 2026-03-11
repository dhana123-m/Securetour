import { useState } from 'react';
import { AlertCircle, MapPin, Phone, Share2, Loader, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function SOSPage() {
  const [sosActive, setSosActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSOS = async () => {
    setLoading(true);
    setSosActive(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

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
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">SOS Emergency</h1>
            <p className="font-paragraph text-foreground/60">Immediate assistance when you need it most</p>
          </motion.div>

          {/* Main SOS Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center justify-center mb-16"
          >
            <motion.button
              onClick={handleSOS}
              disabled={loading}
              whileHover={{ scale: sosActive ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-56 h-56 rounded-full flex items-center justify-center transition-all duration-300 ${
                sosActive
                  ? 'bg-gradient-to-br from-danger to-danger/80 border-4 border-danger'
                  : 'bg-gradient-to-br from-danger to-danger/80 hover:from-danger/90 hover:to-danger border-4 border-danger/50'
              } ${loading ? 'opacity-75' : ''} shadow-2xl shadow-danger/50`}
            >
              <div className="text-center">
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Loader className="w-20 h-20 text-white mx-auto" />
                  </motion.div>
                ) : (
                  <motion.div
                    animate={sosActive ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <AlertCircle className="w-20 h-20 text-white mx-auto mb-3" />
                    <span className="font-heading text-4xl text-white font-bold">SOS</span>
                  </motion.div>
                )}
              </div>
            </motion.button>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-paragraph text-foreground/60 text-center mt-8 max-w-md text-lg"
            >
              {sosActive ? (
                <span className="text-success font-semibold flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Emergency alert sent! Help is on the way.
                </span>
              ) : (
                'Tap the button to activate emergency mode'
              )}
            </motion.p>
          </motion.div>

          {/* Status */}
          {sosActive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-danger/20 to-danger/10 border border-danger/30 rounded-2xl p-8 mb-16"
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="font-heading text-2xl text-danger mb-6"
              >
                Emergency Mode Active
              </motion.h2>
              <div className="space-y-4">
                {[
                  'Your location has been shared with emergency services',
                  'Emergency contacts have been notified',
                  'Nearby volunteers are being alerted',
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-3 h-3 bg-success rounded-full flex-shrink-0"
                    />
                    <span className="font-paragraph text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-info/20 to-info/10 border border-info/30 rounded-2xl p-8"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-info/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Share2 className="w-6 h-6 text-info" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl text-foreground mb-2">Share Live Location</h3>
                  <p className="font-paragraph text-foreground/60">Allow emergency services to track your location in real-time</p>
                </div>
              </div>
              <Button className="w-full h-12 bg-info hover:bg-info/90 text-dark-bg rounded-xl font-bold">
                Enable Live Tracking
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-warning/20 to-warning/10 border border-warning/30 rounded-2xl p-8"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-warning/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl text-foreground mb-2">Emergency Contacts</h3>
                  <p className="font-paragraph text-foreground/60">Notify your emergency contacts immediately</p>
                </div>
              </div>
              <Button className="w-full h-12 bg-warning hover:bg-warning/90 text-dark-bg rounded-xl font-bold">
                Notify Contacts
              </Button>
            </motion.div>
          </motion.div>

          {/* Emergency Services */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-3xl text-foreground mb-8"
            >
              Emergency Services
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Call Police', number: '911', desc: 'Emergency police dispatch', color: 'danger' },
                { title: 'Call Ambulance', number: '112', desc: 'Medical emergency response', color: 'danger' },
                { title: 'Find Nearby Help', number: 'Locate', desc: 'Nearest emergency services', color: 'info' },
              ].map((service, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className={`bg-gradient-to-br ${
                    service.color === 'danger'
                      ? 'from-danger/20 to-danger/10 border-danger/30'
                      : 'from-info/20 to-info/10 border-info/30'
                  } border rounded-2xl p-8`}
                >
                  <h3 className="font-heading text-xl text-foreground mb-2">{service.title}</h3>
                  <p className="font-paragraph text-foreground/60 text-sm mb-4">{service.desc}</p>
                  <Button
                    className={`w-full h-12 rounded-xl font-bold ${
                      service.color === 'danger'
                        ? 'bg-danger hover:bg-danger/90 text-white'
                        : 'bg-info hover:bg-info/90 text-dark-bg'
                    }`}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    {service.number}
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Information */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-3xl text-foreground mb-8"
            >
              Important Information
            </motion.h2>
            <div className="space-y-8">
              {[
                {
                  title: 'What happens when I press SOS?',
                  desc: 'Your location is immediately shared with emergency services, your emergency contacts are notified, and nearby volunteers are alerted to provide assistance.',
                },
                {
                  title: 'Privacy & Safety',
                  desc: 'Your location data is encrypted and only shared with authorized emergency services. You can disable live tracking at any time.',
                },
                {
                  title: 'Emergency Numbers',
                  desc: 'Police: 911 | Ambulance: 112 | Fire: 101 | Tourist Police: 1155',
                },
              ].map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                >
                  <h3 className="font-heading text-xl text-foreground mb-3">{info.title}</h3>
                  <p className="font-paragraph text-foreground/60 leading-relaxed">{info.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
