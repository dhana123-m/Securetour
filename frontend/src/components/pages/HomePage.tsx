import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Link } from 'react-router-dom';
import { AlertCircle, MapPin, Phone, AlertTriangle, TrendingUp, Users, Shield, ArrowRight, Globe, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function HomePage() {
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

  const heroVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
      },
    }),
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-[120rem] mx-auto px-6">
          {/* Hero Section - Full Width */}
          <motion.section
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="mb-20 py-12 md:py-20"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-info/10 border border-info/30 rounded-full"
                  >
                    <Globe className="w-4 h-4 text-info" />
                    <span className="text-sm font-medium text-info">Travel with Confidence</span>
                  </motion.div>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-heading text-6xl md:text-7xl text-foreground leading-tight"
                  >
                    Your Safe Journey <span className="bg-gradient-to-r from-info via-softaccent to-success bg-clip-text text-transparent">Starts Here</span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="font-paragraph text-lg text-foreground/70 max-w-xl leading-relaxed"
                  >
                    Real-time safety alerts, emergency support, and scam prevention. Join thousands of travelers who explore the world with confidence.
                  </motion.p>
                </div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 pt-4"
                >
                  <Link to="/auth" className="flex-1 sm:flex-none">
                    <Button className="w-full h-14 bg-info hover:bg-info/90 text-dark-bg rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2">
                      Get Started <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link to="/dashboard" className="flex-1 sm:flex-none">
                    <Button variant="outline" className="w-full h-14 border-dark-border hover:bg-dark-border/50 text-foreground rounded-xl font-bold text-base transition-all">
                      View Dashboard
                    </Button>
                  </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="grid grid-cols-3 gap-6 pt-8"
                >
                  <div>
                    <p className="font-heading text-3xl text-info">50K+</p>
                    <p className="font-paragraph text-sm text-foreground/60">Active Users</p>
                  </div>
                  <div>
                    <p className="font-heading text-3xl text-success">150+</p>
                    <p className="font-paragraph text-sm text-foreground/60">Countries</p>
                  </div>
                  <div>
                    <p className="font-heading text-3xl text-softaccent">24/7</p>
                    <p className="font-paragraph text-sm text-foreground/60">Support</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Visual */}
              <motion.div
                initial={{ opacity: 0, x: 40, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden lg:block"
              >
                <div className="relative">
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="bg-gradient-to-br from-info/20 to-success/20 rounded-3xl p-8 border border-info/30 backdrop-blur-sm"
                  >
                   <div className="aspect-square rounded-2xl border border-dark-border/50 overflow-hidden">
  <MapContainer
    center={[13.0827, 80.2707]}
    zoom={12}
    style={{ height: "100%", width: "100%" }}
  >
    <TileLayer
      attribution="OpenStreetMap"
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />

    <Marker position={[13.0500, 80.2824]}>
      <Popup>Marina Beach - Safe Area</Popup>
    </Marker>

    <Marker position={[13.0827, 80.2707]}>
      <Popup>Downtown - Moderate Risk</Popup>
    </Marker>

    <Marker position={[13.0600, 80.2500]}>
      <Popup>Dark Street - Dangerous</Popup>
    </Marker>

  </MapContainer>
</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Quick Actions */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-20"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-4xl text-foreground mb-8"
            >
              Quick Actions
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div variants={itemVariants} whileHover={{ y: -8 }}>
                <Link to="/sos">
                  <div className="h-full bg-gradient-to-br from-danger/20 to-danger/10 border border-danger/30 rounded-2xl p-8 hover:border-danger/50 transition-all cursor-pointer">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 bg-danger/20 rounded-xl flex items-center justify-center mb-4"
                    >
                      <AlertCircle className="w-6 h-6 text-danger" />
                    </motion.div>
                    <h3 className="font-heading text-2xl text-foreground mb-2">SOS Emergency</h3>
                    <p className="font-paragraph text-foreground/60">Immediate emergency assistance</p>
                  </div>
                </Link>
              </motion.div>

              <motion.div variants={itemVariants} whileHover={{ y: -8 }}>
                <Link to="/report-scam">
                  <div className="h-full bg-gradient-to-br from-warning/20 to-warning/10 border border-warning/30 rounded-2xl p-8 hover:border-warning/50 transition-all cursor-pointer">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 bg-warning/20 rounded-xl flex items-center justify-center mb-4"
                    >
                      <AlertTriangle className="w-6 h-6 text-warning" />
                    </motion.div>
                    <h3 className="font-heading text-2xl text-foreground mb-2">Report Scam</h3>
                    <p className="font-paragraph text-foreground/60">Help protect other travelers</p>
                  </div>
                </Link>
              </motion.div>

              <motion.div variants={itemVariants} whileHover={{ y: -8 }}>
                <Link to="/emergency-services">
                  <div className="h-full bg-gradient-to-br from-info/20 to-softaccent/10 border border-info/30 rounded-2xl p-8 hover:border-info/50 transition-all cursor-pointer">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 bg-info/20 rounded-xl flex items-center justify-center mb-4"
                    >
                      <Phone className="w-6 h-6 text-info" />
                    </motion.div>
                    <h3 className="font-heading text-2xl text-foreground mb-2">Emergency Services</h3>
                    <p className="font-paragraph text-foreground/60">Local emergency contacts</p>
                  </div>
                </Link>
              </motion.div>
            </div>
          </motion.section>

          {/* Key Features */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-20"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-4xl text-foreground mb-8"
            >
              Why Choose SecureTour
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: Shield, title: 'Real-Time Alerts', desc: 'Get instant notifications about safety concerns in your area' },
                { icon: MapPin, title: 'Safety Heatmap', desc: 'Visual representation of safe and risky areas' },
                { icon: Users, title: 'Community Reports', desc: 'Learn from experiences of thousands of travelers' },
                { icon: Zap, title: 'AI Assistant', desc: 'Smart travel recommendations powered by AI' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  custom={idx}
                  whileHover="hover"
                  className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    className="w-12 h-12 bg-info/20 rounded-xl flex items-center justify-center mb-4"
                  >
                    <feature.icon className="w-6 h-6 text-info" />
                  </motion.div>
                  <h3 className="font-heading text-xl text-foreground mb-2">{feature.title}</h3>
                  <p className="font-paragraph text-foreground/60">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Stats Section */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-20"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                variants={cardVariants}
                custom={0}
                whileHover="hover"
                className="bg-gradient-to-br from-success/20 to-success/10 border border-success/30 rounded-2xl p-8"
              >
                <motion.h3
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring' }}
                  className="font-heading text-4xl text-success mb-2"
                >
                  8.5/10
                </motion.h3>
                <p className="font-paragraph text-foreground/60">Average Safety Score</p>
              </motion.div>

              <motion.div
                variants={cardVariants}
                custom={1}
                whileHover="hover"
                className="bg-gradient-to-br from-warning/20 to-warning/10 border border-warning/30 rounded-2xl p-8"
              >
                <motion.h3
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring' }}
                  className="font-heading text-4xl text-warning mb-2"
                >
                  12
                </motion.h3>
                <p className="font-paragraph text-foreground/60">Active Alerts This Week</p>
              </motion.div>

              <motion.div
                variants={cardVariants}
                custom={2}
                whileHover="hover"
                className="bg-gradient-to-br from-info/20 to-info/10 border border-info/30 rounded-2xl p-8"
              >
                <motion.h3
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring' }}
                  className="font-heading text-4xl text-info mb-2"
                >
                  2.4K
                </motion.h3>
                <p className="font-paragraph text-foreground/60">Travelers Online Now</p>
              </motion.div>
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mb-20 bg-gradient-to-r from-info/10 to-success/10 border border-info/30 rounded-3xl p-12 md:p-16 text-center"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-4xl md:text-5xl text-foreground mb-4"
            >
              Ready to Travel Safely?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-paragraph text-lg text-foreground/70 max-w-2xl mx-auto mb-8"
            >
              Join our community of smart travelers and explore the world with confidence.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/auth">
                <Button className="h-14 px-8 bg-info hover:bg-info/90 text-dark-bg rounded-xl font-bold text-base transition-all">
                  Create Your Account
                </Button>
              </Link>
            </motion.div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
