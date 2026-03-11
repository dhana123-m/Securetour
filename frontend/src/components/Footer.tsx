import { motion } from 'framer-motion';

export default function Footer() {
  const containerVariants = {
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

  const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5,
      },
    }),
  };

  const linkVariants = {
    hover: {
      x: 4,
      color: '#00D9FF',
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.footer
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="bg-gradient-to-b from-dark-card/50 to-dark-bg border-t border-dark-border/50 mt-12 shadow-xl shadow-info/5"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {[
            {
              title: 'SecureTour',
              content: 'Keeping tourists safe worldwide with real-time alerts and emergency support.',
            },
            {
              title: 'Quick Links',
              links: ['Dashboard', 'Safety Tips', 'Emergency'],
            },
            {
              title: 'Support',
              links: ['Help Center', 'Contact Us', 'FAQ'],
            },
            {
              title: 'Legal',
              links: ['Privacy', 'Terms', 'Security'],
            },
          ].map((column, i) => (
            <motion.div
              key={i}
              variants={columnVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <h3 className="text-foreground font-bold mb-4 text-lg">{column.title}</h3>
              {column.content ? (
                <p className="text-foreground/60 text-sm leading-relaxed">{column.content}</p>
              ) : (
                <ul className="space-y-2 text-sm text-foreground/60">
                  {column.links?.map((link, idx) => (
                    <motion.li key={idx} variants={linkVariants} whileHover="hover">
                      <a href="#" className="transition-colors">
                        {link}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-dark-border/50 pt-8 origin-left"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-foreground/60 text-sm"
            >
              © 2024 SecureTour. All rights reserved.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex gap-4"
            >
              {['Twitter', 'Facebook', 'Instagram'].map((social, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  className="text-foreground/60 hover:text-info transition-colors"
                  whileHover={{ scale: 1.2, color: '#00D9FF' }}
                  transition={{ duration: 0.2 }}
                >
                  {social}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
