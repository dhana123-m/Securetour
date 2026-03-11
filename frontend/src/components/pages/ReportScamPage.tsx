import { useState } from 'react';
import { Upload, MapPin, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const scamTypes = [
  'Fake Taxi',
  'Overpriced Guide',
  'Fake Police',
  'Hotel Fraud',
  'Street Scam',
  'Restaurant Overcharge',
  'Fake Tour',
  'Pickpocketing',
  'Other',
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

export default function ReportScamPage() {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    description: '',
    scamType: '',
    image: null as File | null,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData(prev => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ title: '', location: '', description: '', scamType: '', image: null });
      setSubmitted(false);
    }, 3000);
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
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">Report a Scam</h1>
            <p className="font-paragraph text-foreground/60">Help protect other travelers by reporting scams you've encountered</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2"
            >
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-success/20 to-success/10 border border-success/30 rounded-2xl p-8 mb-8"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                    <div>
                      <h2 className="font-heading text-xl text-success mb-2">Report Submitted Successfully!</h2>
                      <p className="font-paragraph text-foreground/60">Thank you for helping keep travelers safe. Our team will review your report shortly.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* Scam Title */}
                <motion.div variants={itemVariants}>
                  <label className="block font-heading text-lg text-foreground mb-3">Scam Title *</label>
                  <Input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Fake Taxi at Airport"
                    required
                    className="h-12 bg-dark-card border-dark-border text-foreground placeholder:text-foreground/40 rounded-xl"
                  />
                </motion.div>

                {/* Scam Type */}
                <motion.div variants={itemVariants}>
                  <label className="block font-heading text-lg text-foreground mb-3">Scam Type *</label>
                  <select
                    name="scamType"
                    value={formData.scamType}
                    onChange={handleInputChange}
                    required
                    className="w-full h-12 bg-dark-card border border-dark-border rounded-xl px-4 text-foreground focus:outline-none focus:border-info font-paragraph"
                  >
                    <option value="">Select a scam type</option>
                    {scamTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </motion.div>

                {/* Location */}
                <motion.div variants={itemVariants}>
                  <label className="block font-heading text-lg text-foreground mb-3">Location *</label>
                  <div className="flex gap-3">
                    <Input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g., Railway Station, Bangkok"
                      required
                      className="h-12 bg-dark-card border-dark-border text-foreground placeholder:text-foreground/40 rounded-xl flex-1"
                    />
                    <Button type="button" className="h-12 w-12 bg-info hover:bg-info/90 text-dark-bg rounded-xl p-0">
                      <MapPin className="w-5 h-5" />
                    </Button>
                  </div>
                </motion.div>

                {/* Description */}
                <motion.div variants={itemVariants}>
                  <label className="block font-heading text-lg text-foreground mb-3">Description *</label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe what happened, how much money was involved, and any other relevant details..."
                    required
                    rows={6}
                    className="bg-dark-card border-dark-border text-foreground placeholder:text-foreground/40 rounded-xl font-paragraph"
                  />
                </motion.div>

                {/* Image Upload */}
                <motion.div variants={itemVariants}>
                  <label className="block font-heading text-lg text-foreground mb-3">Upload Evidence (Optional)</label>
                  <div className="border-2 border-dashed border-dark-border rounded-xl p-8 text-center hover:border-info transition-colors">
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer block">
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Upload className="w-10 h-10 text-info/60 mx-auto mb-3" />
                      </motion.div>
                      <p className="font-paragraph text-foreground/60">
                        {formData.image ? formData.image.name : 'Click to upload or drag and drop'}
                      </p>
                      <p className="font-paragraph text-foreground/40 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
                    </label>
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    className="w-full h-14 bg-danger hover:bg-danger/90 text-white rounded-xl font-bold text-base"
                  >
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Submit Report
                  </Button>
                </motion.div>
              </motion.form>
            </motion.div>

            {/* Sidebar Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 sticky top-24">
                <motion.h2
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-heading text-2xl text-foreground mb-6"
                >
                  Why Report Scams?
                </motion.h2>
                <div className="space-y-4">
                  {[
                    'Help other travelers avoid the same scams',
                    'Contribute to our safety database and heatmap',
                    'Support local authorities in combating tourist fraud',
                    'All reports are verified and kept confidential',
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 bg-info/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-info text-xs font-bold">✓</span>
                      </div>
                      <span className="font-paragraph text-foreground/60 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
