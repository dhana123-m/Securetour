import { useState } from 'react';
import { MapPin, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const alerts = [
  { id: 1, title: 'Fake Taxi', location: 'Railway Station', severity: 'high', time: '2 hours ago', reports: 5, description: 'Unmarked taxis charging 3x normal rates' },
  { id: 2, title: 'Overpriced Guide', location: 'Temple Street', severity: 'medium', time: '4 hours ago', reports: 3, description: 'Tour guides overcharging tourists' },
  { id: 3, title: 'Street Scam', location: 'Market Area', severity: 'medium', time: '6 hours ago', reports: 2, description: 'Shell game and card tricks' },
  { id: 4, title: 'Fake Police', location: 'Tourist District', severity: 'high', time: '8 hours ago', reports: 4, description: 'Impersonators demanding bribes' },
  { id: 5, title: 'Hotel Fraud', location: 'Downtown', severity: 'low', time: '12 hours ago', reports: 1, description: 'Booking discrepancies and hidden charges' },
  { id: 6, title: 'Restaurant Overcharge', location: 'Old Town', severity: 'low', time: '1 day ago', reports: 2, description: 'Inflated bills and hidden menu items' },
];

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

export default function ScamAlertsPage() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const [filterTime, setFilterTime] = useState<'today' | 'week' | 'all'>('all');
  const [filterLocation, setFilterLocation] = useState<'nearby' | 'all'>('all');

  const filteredAlerts = alerts.filter(alert => {
    if (filterTime === 'today' && !alert.time.includes('hours ago') && !alert.time.includes('hour ago')) return false;
    if (filterTime === 'week' && alert.time.includes('day')) return false;
    return true;
  });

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
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Scam Alerts</h1>
            <p className="font-paragraph text-foreground/60">Real-time scam reports from our community. Stay informed and stay safe.</p>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
          >
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
              <div className="flex gap-2">
                <Button
                  onClick={() => setViewMode('map')}
                  className={`h-12 px-6 rounded-xl font-bold transition-all ${
                    viewMode === 'map'
                      ? 'bg-info hover:bg-info/90 text-dark-bg'
                      : 'bg-dark-bg border border-dark-border hover:border-info text-foreground'
                  }`}
                >
                  Map View
                </Button>
                <Button
                  onClick={() => setViewMode('list')}
                  className={`h-12 px-6 rounded-xl font-bold transition-all ${
                    viewMode === 'list'
                      ? 'bg-info hover:bg-info/90 text-dark-bg'
                      : 'bg-dark-bg border border-dark-border hover:border-info text-foreground'
                  }`}
                >
                  List View
                </Button>
              </div>

              <div className="flex gap-3 flex-wrap">
                <select
                  value={filterTime}
                  onChange={(e) => setFilterTime(e.target.value as any)}
                  className="h-12 bg-dark-bg border border-dark-border rounded-xl px-4 text-foreground text-sm focus:outline-none focus:border-info font-paragraph"
                >
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="all">All Time</option>
                </select>

                <select
                  value={filterLocation}
                  onChange={(e) => setFilterLocation(e.target.value as any)}
                  className="h-12 bg-dark-bg border border-dark-border rounded-xl px-4 text-foreground text-sm focus:outline-none focus:border-info font-paragraph"
                >
                  <option value="all">All Locations</option>
                  <option value="nearby">Nearby</option>
                </select>
              </div>
            </div>
          </motion.div>

          {viewMode === 'map' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="font-heading text-3xl text-foreground mb-6"
              >
                Scam Locations Map
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full h-96 bg-dark-bg rounded-xl border border-dark-border/50 flex items-center justify-center overflow-hidden"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <MapPin className="w-16 h-16 text-info/40 mx-auto mb-3" />
                  </motion.div>
                  <p className="font-paragraph text-foreground/60">Interactive map showing scam alert locations</p>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Alerts List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 mb-12"
          >
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert, idx) => (
                <motion.div
                  key={alert.id}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 hover:border-info/30 transition cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-heading text-2xl text-foreground">{alert.title}</h3>
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                          className={`px-4 py-2 rounded-lg text-xs font-bold ${
                            alert.severity === 'high' ? 'bg-danger/20 text-danger' :
                            alert.severity === 'medium' ? 'bg-warning/20 text-warning' :
                            'bg-success/20 text-success'
                          }`}
                        >
                          {alert.severity.toUpperCase()}
                        </motion.span>
                      </div>
                      <p className="font-paragraph text-foreground/60 mb-4">{alert.description}</p>
                      <div className="flex flex-wrap gap-6 text-sm">
                        <span className="flex items-center gap-2 font-paragraph text-foreground/60">
                          <MapPin className="w-4 h-4 text-info" />
                          {alert.location}
                        </span>
                        <span className="font-paragraph text-foreground/60">{alert.time}</span>
                        <span className="font-paragraph text-foreground/60">{alert.reports} reports</span>
                      </div>
                    </div>
                    <div>
                      <Button className="h-12 px-6 bg-info/20 hover:bg-info/30 text-info rounded-xl font-bold">
                        Learn More
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-12 text-center"
              >
                <AlertTriangle className="w-16 h-16 text-foreground/40 mx-auto mb-4" />
                <p className="font-paragraph text-foreground/60">No alerts found for the selected filters</p>
              </motion.div>
            )}
          </motion.div>

          {/* Statistics */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { label: 'Total Active Alerts', value: filteredAlerts.length, color: 'warning' },
              { label: 'High Severity', value: filteredAlerts.filter(a => a.severity === 'high').length, color: 'danger' },
              { label: 'Community Reports', value: filteredAlerts.reduce((sum, a) => sum + a.reports, 0), color: 'info' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className={`bg-gradient-to-br ${
                  stat.color === 'warning' ? 'from-warning/20 to-warning/10 border-warning/30' :
                  stat.color === 'danger' ? 'from-danger/20 to-danger/10 border-danger/30' :
                  'from-info/20 to-info/10 border-info/30'
                } border rounded-2xl p-8`}
              >
                <p className="font-paragraph text-foreground/60 text-sm mb-3">{stat.label}</p>
                <motion.h3
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                  className={`font-heading text-4xl ${
                    stat.color === 'warning' ? 'text-warning' :
                    stat.color === 'danger' ? 'text-danger' :
                    'text-info'
                  }`}
                >
                  {stat.value}
                </motion.h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
