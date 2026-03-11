import { useState } from 'react';
import { AlertTriangle, AlertCircle, MapPin, Trash2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const notifications = [
  { id: 1, type: 'scam', title: 'Scam reported near you', message: 'Fake taxi scam reported at Railway Station', time: '5 minutes ago', read: false },
  { id: 2, type: 'sos', title: 'SOS alert nearby', message: 'Emergency alert from another tourist in your area', time: '1 hour ago', read: false },
  { id: 3, type: 'alert', title: 'Safety warning', message: 'High crime activity reported in Market Street after 8 PM', time: '3 hours ago', read: true },
  { id: 4, type: 'scam', title: 'New scam alert', message: 'Overpriced guide scam reported at Temple Street', time: '5 hours ago', read: true },
  { id: 5, type: 'alert', title: 'Area safety update', message: 'Downtown district safety score improved to 7.5/10', time: '1 day ago', read: true },
  { id: 6, type: 'sos', title: 'Volunteer nearby', message: 'A trained volunteer is available in your area', time: '2 days ago', read: true },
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

export default function NotificationsPage() {
  const [notificationList, setNotificationList] = useState(notifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = filter === 'unread' 
    ? notificationList.filter(n => !n.read)
    : notificationList;

  const handleMarkAsRead = (id: number) => {
    setNotificationList(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const handleDelete = (id: number) => {
    setNotificationList(prev => prev.filter(n => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotificationList(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'scam':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'sos':
        return <AlertCircle className="w-5 h-5 text-danger" />;
      case 'alert':
        return <MapPin className="w-5 h-5 text-info" />;
      default:
        return <CheckCircle className="w-5 h-5 text-success" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'scam':
        return 'from-warning/20 to-warning/10 border-warning/30';
      case 'sos':
        return 'from-danger/20 to-danger/10 border-danger/30';
      case 'alert':
        return 'from-info/20 to-info/10 border-info/30';
      default:
        return 'from-success/20 to-success/10 border-success/30';
    }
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
            className="flex items-start justify-between mb-12"
          >
            <div>
              <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Notifications</h1>
              <p className="font-paragraph text-foreground/60">Stay updated with real-time safety alerts and updates</p>
            </div>
            {notificationList.some(n => !n.read) && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Button
                  onClick={handleMarkAllAsRead}
                  className="h-12 px-6 bg-info/20 hover:bg-info/30 text-info rounded-xl font-bold"
                >
                  Mark all as read
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-3 mb-12"
          >
            <button
              onClick={() => setFilter('all')}
              className={`h-12 px-6 rounded-xl font-bold transition-all ${
                filter === 'all'
                  ? 'bg-info hover:bg-info/90 text-dark-bg'
                  : 'bg-dark-card border border-dark-border hover:border-info text-foreground'
              }`}
            >
              All ({notificationList.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`h-12 px-6 rounded-xl font-bold transition-all ${
                filter === 'unread'
                  ? 'bg-info hover:bg-info/90 text-dark-bg'
                  : 'bg-dark-card border border-dark-border hover:border-info text-foreground'
              }`}
            >
              Unread ({notificationList.filter(n => !n.read).length})
            </button>
          </motion.div>

          {/* Notifications List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4 mb-12"
          >
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification, idx) => (
                <motion.div
                  key={notification.id}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className={`bg-gradient-to-br border rounded-2xl p-8 transition-all ${
                    notification.read
                      ? 'from-dark-card to-dark-bg border-dark-border/50'
                      : `${getColor(notification.type)} border-2`
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                        className="mt-1 flex-shrink-0"
                      >
                        {getIcon(notification.type)}
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="font-heading text-lg text-foreground mb-2">
                          {notification.title}
                        </h3>
                        <p className="font-paragraph text-foreground/60 mb-3">{notification.message}</p>
                        <p className="font-paragraph text-foreground/40 text-sm">{notification.time}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {!notification.read && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 + idx * 0.1 }}
                        >
                          <Button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="h-10 w-10 p-0 bg-info/20 hover:bg-info/30 text-info rounded-lg"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </Button>
                        </motion.div>
                      )}
                      <Button
                        onClick={() => handleDelete(notification.id)}
                        className="h-10 w-10 p-0 bg-dark-bg hover:bg-danger/20 text-foreground/60 hover:text-danger rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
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
                <CheckCircle className="w-16 h-16 text-foreground/40 mx-auto mb-4" />
                <p className="font-paragraph text-foreground/60">No notifications</p>
              </motion.div>
            )}
          </motion.div>

          {/* Notification Settings Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="font-heading text-2xl text-foreground mb-8"
            >
              Notification Types
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: AlertTriangle, label: 'Scam Alerts', desc: 'New scam reports in your area', color: 'warning' },
                { icon: AlertCircle, label: 'SOS Alerts', desc: 'Emergency alerts from other tourists', color: 'danger' },
                { icon: MapPin, label: 'Safety Warnings', desc: 'Area safety updates and warnings', color: 'info' },
                { icon: CheckCircle, label: 'Positive Updates', desc: 'Safety improvements and good news', color: 'success' },
              ].map((item, idx) => {
                const Icon = item.icon;
                const iconColor = item.color === 'warning' ? 'text-warning' :
                                 item.color === 'danger' ? 'text-danger' :
                                 item.color === 'info' ? 'text-info' :
                                 'text-success';
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="flex gap-4"
                  >
                    <Icon className={`w-6 h-6 ${iconColor} flex-shrink-0 mt-1`} />
                    <div>
                      <p className="font-heading text-foreground font-semibold">{item.label}</p>
                      <p className="font-paragraph text-foreground/60 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
