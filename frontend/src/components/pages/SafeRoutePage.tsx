import { useState } from 'react';
import { MapPin, Navigation, AlertTriangle, CheckCircle } from 'lucide-react';
import "leaflet/dist/leaflet.css";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { MapContainer,TileLayer,Polyline} from 'react-leaflet';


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

export default function SafeRoutePage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [routeFound, setRouteFound] = useState(false);
  const [routeCoords, setRouteCoords] = useState<any[]>([]);

  const handleFindRoute = async () => {

  if (!from || !to) return;

  try {

    const response = await fetch("http://127.0.0.1:8000/api/routes/safe-route", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from_location: from,
        to_location: to
      })
    });

    const data = await response.json();

    console.log(data);

    setRouteCoords(data.coordinates);
    setRouteFound(true);

  } catch (error) {
    console.error(error);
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
            className="mb-12"
          >
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Find Safe Route</h1>
            <p className="font-paragraph text-foreground/60">Get the safest route from your current location to your destination</p>
          </motion.div>

          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-heading text-lg text-foreground mb-3">From Location</label>
                <Input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Enter starting location"
                  className="h-12 bg-dark-bg border-dark-border text-foreground placeholder:text-foreground/40 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-heading text-lg text-foreground mb-3">To Destination</label>
                <Input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Enter destination"
                  className="h-12 bg-dark-bg border-dark-border text-foreground placeholder:text-foreground/40 rounded-xl"
                />
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleFindRoute}
                  className="w-full h-12 bg-info hover:bg-info/90 text-dark-bg rounded-xl font-bold"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Find Safe Route
                </Button>
              </div>
            </div>
          </motion.div>

          {routeFound && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Map Section */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
              >
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-heading text-3xl text-foreground mb-6"
                >
                  Route Map
                </motion.h2>
                <motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.4 }}
  className="w-full h-96 rounded-xl border border-dark-border/50 overflow-hidden"
>

<MapContainer
  center={[13.0827, 80.2707]}
  zoom={13}
  style={{ height: "100%", width: "100%" }}
>

  <TileLayer
    attribution="&copy; OpenStreetMap contributors"
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />

  {routeCoords.length > 0 && (
    <Polyline positions={routeCoords} color="blue" />
  )}

</MapContainer>

</motion.div>
              </motion.div>

              {/* Route Details */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12"
              >
                {/* Safety Score */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="bg-gradient-to-br from-success/20 to-success/10 border border-success/30 rounded-2xl p-8"
                >
                  <h3 className="font-heading text-xl text-foreground mb-6">Route Safety Score</h3>
                  <div className="flex items-center justify-center mb-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4, type: 'spring' }}
                      className="text-6xl font-heading text-success"
                    >
                      8.5
                    </motion.div>
                    <span className="font-paragraph text-foreground/60 ml-2 text-xl">/10</span>
                  </div>
                  <p className="font-paragraph text-foreground/60 text-center">This route is relatively safe</p>
                </motion.div>

                {/* Route Info */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="bg-gradient-to-br from-info/20 to-info/10 border border-info/30 rounded-2xl p-8"
                >
                  <h3 className="font-heading text-xl text-foreground mb-6">Route Information</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Distance', value: '2.5 km' },
                      { label: 'Estimated Time', value: '15 minutes' },
                      { label: 'Transport', value: 'Walking / Taxi' },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + idx * 0.1 }}
                      >
                        <p className="font-paragraph text-foreground/60 text-sm">{item.label}</p>
                        <p className="font-heading text-foreground font-semibold">{item.value}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Alerts */}
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="bg-gradient-to-br from-warning/20 to-warning/10 border border-warning/30 rounded-2xl p-8"
                >
                  <h3 className="font-heading text-xl text-foreground mb-6">Route Alerts</h3>
                  <div className="space-y-4">
                    {[
                      { icon: AlertTriangle, text: 'Avoid Market Street after 8 PM', color: 'warning' },
                      { icon: CheckCircle, text: 'Main road is well-lit and safe', color: 'success' },
                    ].map((alert, idx) => {
                      const Icon = alert.icon;
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + idx * 0.1 }}
                          className="flex gap-3"
                        >
                          <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${alert.color === 'warning' ? 'text-warning' : 'text-success'}`} />
                          <p className="font-paragraph text-foreground/60 text-sm">{alert.text}</p>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </motion.div>

              {/* Alternative Routes */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
              >
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-heading text-3xl text-foreground mb-8"
                >
                  Alternative Safe Routes
                </motion.h2>
                <div className="space-y-4">
                  {[
                    { name: 'Route A (Recommended)', safety: 8.5, distance: '2.5 km', time: '15 min', description: 'Main road with good lighting' },
                    { name: 'Route B (Scenic)', safety: 7.8, distance: '3.2 km', time: '20 min', description: 'Through parks and residential areas' },
                    { name: 'Route C (Fastest)', safety: 7.2, distance: '2.1 km', time: '12 min', description: 'Direct route with some narrow streets' },
                  ].map((route, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      whileHover={{ x: 8 }}
                      className="flex items-start justify-between p-6 bg-dark-bg rounded-xl border border-dark-border/50 hover:border-info/30 transition cursor-pointer"
                    >
                      <div className="flex-1">
                        <h4 className="font-heading text-lg text-foreground mb-2">{route.name}</h4>
                        <p className="font-paragraph text-foreground/60 text-sm mb-4">{route.description}</p>
                        <div className="flex gap-6 text-sm">
                          <span className="font-paragraph text-foreground/60">
                            <span className="text-info font-semibold">{route.distance}</span> • {route.time}
                          </span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="font-heading text-3xl text-success">{route.safety}</div>
                        <p className="font-paragraph text-foreground/60 text-xs">Safety Score</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Safety Tips */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8"
              >
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-heading text-3xl text-foreground mb-8"
                >
                  Safety Tips for This Route
                </motion.h2>
                <ul className="space-y-4">
                  {[
                    'Stay on main roads and avoid shortcuts through alleys',
                    'Keep valuables hidden and be aware of your surroundings',
                    'Travel with others when possible, especially at night',
                    'Use official taxis or ride-sharing apps',
                    'Share your live location with a trusted contact',
                  ].map((tip, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="w-2 h-2 bg-info rounded-full mt-2 flex-shrink-0" />
                      <span className="font-paragraph text-foreground/60">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
