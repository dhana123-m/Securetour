import { useState } from 'react';
import { Send, Lightbulb, HelpCircle, AlertCircle, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const quickQuestions = [
  'Is this area safe at night?',
  'Nearest hospital?',
  'Safe route to airport?',
  'Common scams in this area?',
];

const quickButtons = [
  { label: 'Safety Tips', icon: Lightbulb },
  { label: 'Emergency Numbers', icon: AlertCircle },
  { label: 'Travel Advice', icon: HelpCircle },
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

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>(
    [{ role: 'assistant', content: 'Hello! I\'m your SecureTour AI Assistant. I\'m here to help you stay safe while traveling. Ask me anything about safety, scams, emergency services, or travel tips!' }]
  );
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: messageText }]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const responses: { [key: string]: string } = {
        'safe': 'This area is generally safe during the day, but I recommend avoiding it after 8 PM. Stay in well-lit areas and avoid displaying valuables.',
        'hospital': 'The nearest hospital is City General Hospital, located 0.8 km away. You can call them at +1-555-0201 or use the Emergency Services page for directions.',
        'airport': 'The safest route to the airport is via Main Street and Highway 5. Estimated time: 25 minutes. Use verified taxi services or ride-sharing apps.',
        'scam': 'Common scams in this area include fake taxis, overpriced guides, and street games. Always use official services and verify prices before agreeing.',
        'default': 'I\'m here to help! You can ask me about safety, scams, emergency services, or travel tips. What would you like to know?'
      };

      let response = responses.default;
      for (const [key, value] of Object.entries(responses)) {
        if (messageText.toLowerCase().includes(key)) {
          response = value;
          break;
        }
      }

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <Header />

      <main className="pt-20 pb-12 flex-1 flex flex-col">
        <div className="max-w-[120rem] mx-auto w-full px-6 flex flex-col h-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-2">AI Travel Assistant</h1>
            <p className="font-paragraph text-foreground/60">Ask me anything about safety, scams, emergency services, or travel tips</p>
          </motion.div>

          {/* Chat Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border/50 rounded-2xl p-8 mb-8 overflow-y-auto"
          >
            <div className="space-y-6 max-w-3xl">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md px-6 py-4 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-info text-dark-bg'
                        : 'bg-dark-bg border border-dark-border/50 text-foreground'
                    }`}
                  >
                    <p className="font-paragraph text-base leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-dark-bg border border-dark-border/50 text-foreground px-6 py-4 rounded-2xl">
                    <div className="flex gap-2 items-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Loader className="w-5 h-5 text-info" />
                      </motion.div>
                      <span className="font-paragraph text-sm">Thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-8"
            >
              <p className="font-paragraph text-foreground/60 text-sm mb-4">Quick questions:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {quickQuestions.map((question, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    whileHover={{ x: 8 }}
                    onClick={() => handleSendMessage(question)}
                    className="text-left px-6 py-4 bg-dark-card border border-dark-border/50 text-foreground rounded-xl hover:border-info/50 transition font-paragraph text-sm"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Input Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <div className="flex gap-3">
              <Input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything..."
                className="h-12 bg-dark-card border-dark-border text-foreground placeholder:text-foreground/40 rounded-xl font-paragraph"
              />
              <Button
                onClick={() => handleSendMessage()}
                disabled={loading || !input.trim()}
                className="h-12 w-12 bg-info hover:bg-info/90 text-dark-bg rounded-xl p-0"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>

            {/* Quick Buttons */}
            <div className="flex gap-3 flex-wrap">
              {quickButtons.map((btn, idx) => {
                const Icon = btn.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                  >
                    <Button
                      onClick={() => handleSendMessage(btn.label)}
                      className="h-11 px-6 bg-dark-card border border-dark-border hover:border-info text-foreground rounded-xl font-bold transition-all"
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {btn.label}
                    </Button>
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
