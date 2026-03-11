import { useState } from 'react';
import { MapPin, Phone, Navigation, Hospital, Shield, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const services = [
  {
    category: 'Police Stations',
    icon: Shield,
    color: 'danger',
    items: [
      { name: 'Central Police Station', distance: '0.5 km', phone: '+1-555-0101', address: 'Main Street' },
      { name: 'Tourist Police', distance: '1.2 km', phone: '+1-555-0102', address: 'Downtown' },
      { name: 'Airport Police', distance: '8.5 km', phone: '+1-555-0103', address: 'Airport Road' },
    ]
  },
  {
    category: 'Hospitals',
    icon: Hospital,
    color: 'success',
    items: [
      { name: 'City General Hospital', distance: '0.8 km', phone: '+1-555-0201', address: 'Medical Plaza' },
      { name: 'Emergency Clinic', distance: '1.5 km', phone: '+1-555-0202', address: 'Health Center' },
      { name: 'International Hospital', distance: '3.2 km', phone: '+1-555-0203', address: 'Hospital Lane' },
    ]
  },
  {
    category: 'Embassies',
    icon: MapPin,
    color: 'info',
    items: [
      { name: 'US Embassy', distance: '2.1 km', phone: '+1-555-0301', address: 'Embassy Row' },
      { name: 'UK Embassy', distance: '2.3 km', phone: '+1-555-0302', address: 'Embassy Row' },
      { name: 'Canadian Embassy', distance: '2.5 km', phone: '+1-555-0303', address: 'Embassy Row' },
    ]
  },
  {
    category: 'Verified Taxis',
    icon: Car,
    color: 'warning',
    items: [
      { name: 'Safe Taxi Co.', distance: '0.3 km', phone: '+1-555-0401', address: 'Taxi Stand' },
      { name: 'City Cabs', distance: '0.6 km', phone: '+1-555-0402', address: 'Station' },
      { name: 'Tourist Taxi Service', distance: '1.1 km', phone: '+1-555-0403', address: 'Downtown' },
    ]
  },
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

export default function EmergencyServicesPage() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Emergency Services</h1>
            <p className="font-paragraph text-foreground/60">Find nearby police, hospitals, embassies, and verified transportation services</p>
          </motion.div>

          {/* View Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-6 mb-12 flex gap-2"
          >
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
                Emergency Services Map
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
                  <p className="font-paragraph text-foreground/60">Interactive map showing nearby emergency services</p>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-3 mb-12 overflow-x-auto pb-2"
          >
            {services.map((service, idx) => (
              <motion.button
                key={service.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                onClick={() => setSelectedCategory(selectedCategory === service.category ? null : service.category)}
                className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === service.category
                    ? 'bg-info text-dark-bg'
                    : 'bg-dark-card border border-dark-border hover:border-info text-foreground'
                }`}
              >
                {service.category}
              </motion.button>
            ))}
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12 mb-12"
          >
            {services.map(service => {
              const Icon = service.icon;
              const isSelected = selectedCategory === null || selectedCategory === service.category;

              if (!isSelected) return null;

              const colorClass = service.color === 'danger' ? 'from-danger/20 to-danger/10 border-danger/30' :
                                service.color === 'success' ? 'from-success/20 to-success/10 border-success/30' :
                                service.color === 'info' ? 'from-info/20 to-info/10 border-info/30' :
                                'from-warning/20 to-warning/10 border-warning/30';
              const textColor = service.color === 'danger' ? 'text-danger' :
                               service.color === 'success' ? 'text-success' :
                               service.color === 'info' ? 'text-info' :
                               'text-warning';

              return (
                <motion.div key={service.category} variants={itemVariants}>
                  <div className="flex items-center gap-3 mb-8">
                    <Icon className={`w-8 h-8 ${textColor}`} />
                    <h2 className="font-heading text-3xl text-foreground">{service.category}</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {service.items.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        whileHover={{ y: -8 }}
                        className={`bg-gradient-to-br ${colorClass} border rounded-2xl p-8`}
                      >
                        <h3 className="font-heading text-xl text-foreground mb-4">{item.name}</h3>
                        <div className="space-y-4 mb-6">
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
                            <span className="font-paragraph text-foreground/60 text-sm">{item.address}</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <Navigation className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
                            <span className="font-paragraph text-foreground/60 text-sm">{item.distance} away</span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Button className="flex-1 h-11 bg-danger hover:bg-danger/90 text-white rounded-lg font-bold">
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </Button>
                          <Button className="flex-1 h-11 bg-info hover:bg-info/90 text-dark-bg rounded-lg font-bold">
                            <Navigation className="w-4 h-4 mr-2" />
                            Directions
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Emergency Numbers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ y: -8 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="font-heading text-3xl text-foreground mb-8"
            >
              Emergency Numbers
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Police', number: '911', color: 'danger' },
                { label: 'Ambulance', number: '112', color: 'success' },
                { label: 'Fire', number: '101', color: 'warning' },
                { label: 'Tourist Police', number: '1155', color: 'info' },
              ].map((emergency, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-dark-bg rounded-xl p-6 border ${
                    emergency.color === 'danger' ? 'border-danger/30' :
                    emergency.color === 'success' ? 'border-success/30' :
                    emergency.color === 'warning' ? 'border-warning/30' :
                    'border-info/30'
                  }`}
                >
                  <p className="font-paragraph text-foreground/60 text-sm mb-3">{emergency.label}</p>
                  <p className={`font-heading text-4xl ${
                    emergency.color === 'danger' ? 'text-danger' :
                    emergency.color === 'success' ? 'text-success' :
                    emergency.color === 'warning' ? 'text-warning' :
                    'text-info'
                  }`}>
                    {emergency.number}
                  </p>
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
