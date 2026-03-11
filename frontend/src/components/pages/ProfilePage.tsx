import { useState,useEffect } from 'react';
import { User, Mail, Phone, MapPin, Edit2, Lock, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
  });

  useEffect(() => {

  const token = localStorage.getItem("token");

  if (!token) return;

  fetch("http://127.0.0.1:8000/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  .then(res => res.json())
  .then(data => {
    console.log("Profile Data:", data);

    setProfile({
      name: data.name,
      email: data.email,
      phone: data.phone,
      country: data.country || "",
      city: data.city || ""
    });
  });

}, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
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
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Profile</h1>
            <p className="font-paragraph text-foreground/60">Manage your account and security settings</p>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
          >
            <div className="flex items-center gap-8 mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="w-32 h-32 bg-gradient-to-br from-info to-success rounded-full flex items-center justify-center flex-shrink-0"
              >
                <User className="w-16 h-16 text-white" />
              </motion.div>
              <div>
                <h2 className="font-heading text-3xl text-foreground mb-2">{profile.name}</h2>
                <p className="font-paragraph text-foreground/60">Verified Tourist</p>
              </div>
            </div>

            {isEditing ? (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {[
                  { label: 'Full Name', name: 'name' },
                  { label: 'Email', name: 'email', type: 'email' },
                  { label: 'Phone', name: 'phone', type: 'tel' },
                  { label: 'Country', name: 'country' },
                  { label: 'City', name: 'city' },
                ].map((field, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <label className="block font-heading text-lg text-foreground mb-3">{field.label}</label>
                    <Input
                      type={field.type || 'text'}
                      name={field.name}
                      value={profile[field.name as keyof typeof profile]}
                      onChange={handleInputChange}
                      className="h-12 bg-dark-bg border-dark-border text-foreground rounded-xl font-paragraph"
                    />
                  </motion.div>
                ))}
                <motion.div
                  variants={itemVariants}
                  className="flex gap-4 pt-4"
                >
                  <Button onClick={handleSave} className="flex-1 h-12 bg-success hover:bg-success/90 text-white rounded-xl font-bold">
                    Save Changes
                  </Button>
                  <Button onClick={() => setIsEditing(false)} className="flex-1 h-12 bg-dark-bg border border-dark-border hover:border-info text-foreground rounded-xl font-bold">
                    Cancel
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {[
                  { icon: Mail, label: 'Email', value: profile.email },
                  { icon: Phone, label: 'Phone', value: profile.phone },
                  { icon: MapPin, label: 'Location', value: `${profile.city}, ${profile.country}` },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className="flex items-center gap-4 p-6 bg-dark-bg rounded-xl border border-dark-border/50"
                    >
                      <Icon className="w-6 h-6 text-info flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-paragraph text-foreground/60 text-sm">{item.label}</p>
                        <p className="font-heading text-foreground font-semibold">{item.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
                <motion.div
                  variants={itemVariants}
                  className="pt-4"
                >
                  <Button onClick={() => setIsEditing(true)} className="w-full h-12 bg-info hover:bg-info/90 text-dark-bg rounded-xl font-bold">
                    <Edit2 className="w-5 h-5 mr-2" />
                    Edit Profile
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </motion.div>

          {/* Security Section */}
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
              className="font-heading text-2xl text-foreground mb-8"
            >
              Security
            </motion.h2>
            <div className="space-y-4">
              {[
                { label: 'Change Password', icon: Lock },
                { label: 'Two-Factor Authentication', icon: Lock },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                  >
                    <Button className="w-full h-12 bg-dark-bg hover:bg-dark-border/50 text-foreground border border-dark-border rounded-xl font-bold justify-start px-6">
                      <Icon className="w-5 h-5 mr-3" />
                      {item.label}
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Emergency Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-12"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="font-heading text-2xl text-foreground mb-3"
            >
              Emergency Contacts
            </motion.h2>
            <p className="font-paragraph text-foreground/60 mb-8">Add contacts to be notified in case of emergency</p>
            <div className="space-y-4">
              {[1, 2].map((idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="p-6 bg-dark-bg rounded-xl border border-dark-border/50"
                >
                  <p className="font-paragraph text-foreground/60 text-sm mb-3">Contact {idx}</p>
                  <Input
                    type="text"
                    placeholder="Name and phone number"
                    className="h-12 bg-dark-card border-dark-border text-foreground rounded-lg font-paragraph"
                  />
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Button className="w-full h-12 bg-info/20 hover:bg-info/30 text-info rounded-xl font-bold">
                  Add Emergency Contact
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Account Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button className="w-full h-12 bg-dark-bg hover:bg-dark-border/50 text-foreground border border-dark-border rounded-xl font-bold justify-start px-6">
              <LogOut className="w-5 h-5 mr-3" />
              Sign Out
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
