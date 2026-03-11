import { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, CheckCircle } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';



const safetyAreas = [
  { name: 'Marina Beach', score: 8.5, status: 'safe' },
  { name: 'Downtown District', score: 7.2, status: 'moderate' },
  { name: 'Dark Street', score: 3.5, status: 'dangerous' },
  { name: 'Temple Area', score: 8.1, status: 'safe' },
  { name: 'Market Street', score: 5.8, status: 'moderate' },
  { name: 'Airport Road', score: 7.9, status: 'safe' },
  { name: 'Old Town', score: 4.2, status: 'dangerous' },
  { name: 'Park Area', score: 8.7, status: 'safe' },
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

export default function SafetyHeatmapPage() {
  
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const getAreaColor = (status: string) => {
    if (status === 'safe') return 'from-success/20 to-success/10 border-success/30';
    if (status === 'moderate') return 'from-warning/20 to-warning/10 border-warning/30';
    return 'from-danger/20 to-danger/10 border-danger/30';
  };

  const getScoreColor = (status: string) => {
    if (status === 'safe') return 'text-success';
    if (status === 'moderate') return 'text-warning';
    return 'text-danger';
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
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Safety Heatmap</h1>
            <p className="font-paragraph text-foreground/60">Real-time safety risk assessment for different areas. Green = Safe, Yellow = Medium Risk, Red = Dangerous.</p>
          </motion.div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-heading text-3xl text-foreground mb-6"
            >
              Interactive Safety Map
            </motion.h2>
           <MapContainer
  center={[13.0827, 80.2707]}
  zoom={12}
  style={{ height: "400px", width: "100%" }}
  className="rounded-xl border border-dark-border/50"
>
  <TileLayer
    attribution="OpenStreetMap"
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  {safetyAreas.map((area, index) => {

    const coords = {
      "Marina Beach": [13.0500, 80.2824],
      "Downtown District": [13.0827, 80.2707],
      "Dark Street": [13.0600, 80.2500],
      "Temple Area": [13.0700, 80.2600],
      "Market Street": [13.0900, 80.2800],
      "Airport Road": [13.0100, 80.2200],
      "Old Town": [13.0750, 80.2450],
      "Park Area": [13.0950, 80.2650]
    };

    const position = coords[area.name];

    if (!position) return null;

    return (
      <Marker key={index} position={position}>
        <Popup>
          <b>{area.name}</b>
          <br />
          Safety Score: {area.score}
          <br />
          Status: {area.status}
        </Popup>
      </Marker>
    );
  })}
</MapContainer>
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
          >
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="font-heading text-2xl text-foreground mb-8"
            >
              Safety Levels
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { color: 'success', label: 'Safe (7.0 - 10.0)', desc: 'Well-lit, populated areas' },
                { color: 'warning', label: 'Medium Risk (4.0 - 6.9)', desc: 'Exercise caution' },
                { color: 'danger', label: 'Dangerous (0.0 - 3.9)', desc: 'Avoid if possible' },
              ].map((level, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className={`w-6 h-6 rounded-lg flex-shrink-0 mt-1 ${
                    level.color === 'success' ? 'bg-success' :
                    level.color === 'warning' ? 'bg-warning' :
                    'bg-danger'
                  }`} />
                  <div>
                    <p className="font-heading text-foreground font-semibold">{level.label}</p>
                    <p className="font-paragraph text-foreground/60 text-sm">{level.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Areas Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {safetyAreas.map((area, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedArea(selectedArea === area.name ? null : area.name)}
                className={`bg-gradient-to-br ${getAreaColor(area.status)} border rounded-2xl p-8 cursor-pointer transition-all`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-1">{area.name}</h3>
                    <p className="font-paragraph text-foreground/60 text-sm capitalize">{area.status}</p>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                    className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      area.status === 'safe' ? 'bg-success/20' :
                      area.status === 'moderate' ? 'bg-warning/20' :
                      'bg-danger/20'
                    }`}
                  >
                    <span className={`font-heading text-2xl font-bold ${getScoreColor(area.status)}`}>
                      {area.score}
                    </span>
                  </motion.div>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  {area.status === 'safe' && <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />}
                  {area.status === 'moderate' && <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />}
                  {area.status === 'dangerous' && <AlertTriangle className="w-5 h-5 text-danger flex-shrink-0" />}
                  <span className="font-paragraph text-foreground/60 text-sm">
                    {area.status === 'safe' && 'Generally safe for tourists'}
                    {area.status === 'moderate' && 'Be aware of surroundings'}
                    {area.status === 'dangerous' && 'Avoid if possible'}
                  </span>
                </div>

                {selectedArea === area.name && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-4 border-t border-current border-opacity-20"
                  >
                    <p className="font-paragraph text-foreground/60 text-sm">
                      {area.status === 'safe' && 'This area is well-lit and populated. Recommended for tourists.'}
                      {area.status === 'moderate' && 'Exercise caution, especially after dark. Avoid displaying valuables.'}
                      {area.status === 'dangerous' && 'High crime rate. Avoid traveling alone. Use official transportation.'}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Statistics */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { label: 'Safe Areas', count: safetyAreas.filter(a => a.status === 'safe').length, color: 'success', icon: CheckCircle },
              { label: 'Medium Risk', count: safetyAreas.filter(a => a.status === 'moderate').length, color: 'warning', icon: AlertTriangle },
              { label: 'Dangerous', count: safetyAreas.filter(a => a.status === 'dangerous').length, color: 'danger', icon: AlertTriangle },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              const colorClass = stat.color === 'success' ? 'from-success/20 to-success/10 border-success/30' :
                                stat.color === 'warning' ? 'from-warning/20 to-warning/10 border-warning/30' :
                                'from-danger/20 to-danger/10 border-danger/30';
              const textColor = stat.color === 'success' ? 'text-success' :
                               stat.color === 'warning' ? 'text-warning' :
                               'text-danger';

              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className={`bg-gradient-to-br ${colorClass} border rounded-2xl p-8`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-paragraph text-foreground/60 text-sm mb-3">{stat.label}</p>
                      <motion.h3
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                        className={`font-heading text-4xl font-bold ${textColor}`}
                      >
                        {stat.count}
                      </motion.h3>
                    </div>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    >
                      <Icon className={`w-12 h-12 ${textColor} opacity-20`} />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
