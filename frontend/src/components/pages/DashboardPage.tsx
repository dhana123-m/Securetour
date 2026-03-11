import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, AlertTriangle, Users, MapPin, Activity, Clock, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';

const scamData = [
  { city: 'Bangkok', count: 45 },
  { city: 'Delhi', count: 38 },
  { city: 'Cairo', count: 32 },
  { city: 'Paris', count: 28 },
  { city: 'Rome', count: 25 },
];

const sosData = [
  { date: 'Mon', incidents: 12 },
  { date: 'Tue', incidents: 19 },
  { date: 'Wed', incidents: 15 },
  { date: 'Thu', incidents: 22 },
  { date: 'Fri', incidents: 18 },
  { date: 'Sat', incidents: 25 },
  { date: 'Sun', incidents: 20 },
];

const scamTypes = [
  { name: 'Fake Taxi', value: 35 },
  { name: 'Overpriced Guide', value: 25 },
  { name: 'Fake Police', value: 20 },
  { name: 'Hotel Fraud', value: 15 },
  { name: 'Street Scam', value: 5 },
];

const COLORS = ['#FF4444', '#FFB800', '#00D966', '#00D9FF', '#9D4EDD'];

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

export default function DashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'SOS', path: '/sos' },
    { label: 'Report Scam', path: '/report-scam' },
    { label: 'Safe Route', path: '/safe-route' },
    { label: 'Scam Alerts', path: '/scam-alerts' },
    { label: 'Emergency', path: '/emergency-services' },
    { label: 'AI Assistant', path: '/ai-assistant' },
    { label: 'Safety Heatmap', path: '/safety-heatmap' },
    { label: 'Notifications', path: '/notifications' },
    { label: 'Settings', path: '/settings' },
  ];
  return (
    <div className="min-h-screen bg-light-bg">
      <Header />

      {/* Dashboard Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-16 left-0 right-0 bg-light-card border-b border-light-border z-40 shadow-sm"
      >
        <div className="max-w-[120rem] mx-auto px-6">
          <div className="flex items-center justify-between py-4">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="px-4 py-2 text-light-text hover:bg-light-info/10 hover:text-light-info rounded-lg transition-all duration-200 font-paragraph text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-light-info/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-light-text" />
              ) : (
                <Menu className="w-5 h-5 text-light-text" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pb-4 space-y-2"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-light-text hover:bg-light-info/10 hover:text-light-info rounded-lg transition-all duration-200 font-paragraph text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
        </div>
      </motion.nav>

      <main className="pt-32 pb-12">
        <div className="max-w-[120rem] mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="font-heading text-5xl md:text-6xl text-light-text mb-2">Dashboard</h1>
            <p className="font-paragraph text-light-text-secondary">Real-time insights and analytics</p>
          </motion.div>

          {/* Statistics Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {[
              { label: 'Total Users', value: '24.5K', icon: Users, color: 'info' },
              { label: 'Active Tourists', value: '8.2K', icon: MapPin, color: 'success' },
              { label: 'SOS Alerts', value: '156', icon: AlertTriangle, color: 'danger' },
              { label: 'Scam Reports', value: '342', icon: TrendingUp, color: 'warning' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              const colorClass = stat.color === 'info' ? 'from-light-info/10 to-light-info/5 border-light-info/30' :
                                stat.color === 'success' ? 'from-light-success/10 to-light-success/5 border-light-success/30' :
                                stat.color === 'danger' ? 'from-light-danger/10 to-light-danger/5 border-light-danger/30' :
                                'from-light-warning/10 to-light-warning/5 border-light-warning/30';
              const textColor = stat.color === 'info' ? 'text-light-info' :
                               stat.color === 'success' ? 'text-light-success' :
                               stat.color === 'danger' ? 'text-light-danger' :
                               'text-light-warning';

              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  custom={idx}
                  whileHover="hover"
                  className={`bg-gradient-to-br ${colorClass} border rounded-2xl p-8`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-paragraph text-light-text-secondary text-sm mb-2">{stat.label}</p>
                      <motion.h3
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                        className={`font-heading text-4xl ${textColor}`}
                      >
                        {stat.value}
                      </motion.h3>
                    </div>
                    <motion.div
                      animate={{ rotate: 0 }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      className={`w-12 h-12 bg-${stat.color}/10 rounded-xl flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${textColor}`} />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Charts Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
          >
            {/* Scams per City */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-light-card border border-light-border rounded-2xl p-8 shadow-sm"
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-heading text-2xl text-light-text mb-6"
              >
                Scams per City
              </motion.h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={scamData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="city" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }} />
                  <Bar dataKey="count" fill="#EF4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* SOS Incidents */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-light-card border border-light-border rounded-2xl p-8 shadow-sm"
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-heading text-2xl text-light-text mb-6"
              >
                SOS Incidents (Weekly)
              </motion.h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sosData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="date" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }} />
                  <Line type="monotone" dataKey="incidents" stroke="#0EA5E9" strokeWidth={2} dot={{ fill: '#0EA5E9' }} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </motion.div>

          {/* Bottom Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Scam Types Distribution */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-light-card border border-light-border rounded-2xl p-8 shadow-sm"
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-heading text-2xl text-light-text mb-6"
              >
                Scam Types Distribution
              </motion.h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={scamTypes}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {scamTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }} />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-light-card border border-light-border rounded-2xl p-8 shadow-sm"
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-heading text-2xl text-light-text mb-6"
              >
                Recent Activity
              </motion.h2>
              <div className="space-y-4">
                {[
                  { type: 'SOS', message: 'Emergency alert from Bangkok', time: '5 min ago' },
                  { type: 'SCAM', message: 'New scam report: Fake Taxi', time: '12 min ago' },
                  { type: 'USER', message: 'New user registered', time: '23 min ago' },
                  { type: 'ALERT', message: 'Safety warning issued', time: '1 hour ago' },
                ].map((activity, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    whileHover={{ x: 8 }}
                    className="flex items-start gap-4 p-4 bg-light-bg rounded-xl border border-light-border hover:border-light-info/30 transition-all"
                  >
                    <div className={`w-3 h-3 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === 'SOS' ? 'bg-light-danger' :
                      activity.type === 'SCAM' ? 'bg-light-warning' :
                      activity.type === 'USER' ? 'bg-light-success' : 'bg-light-info'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-paragraph text-light-text text-sm font-semibold">{activity.message}</p>
                      <p className="font-paragraph text-light-text-secondary text-xs mt-1">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
