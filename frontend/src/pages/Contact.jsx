import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { 
  Mail, Phone, MapPin, Clock, Send, 
  MessageSquare, HelpCircle, ChevronRight
} from "lucide-react";

const faqs = [
  { q: "How does SafeRoute calculate safety scores?", a: "We analyze crime data, lighting conditions, traffic patterns, and user reports to generate real-time safety scores." },
  { q: "Is my location data secure?", a: "Yes! We use end-to-end encryption and never share your location without your explicit consent." },
  { q: "How quickly do police respond to SOS alerts?", a: "Our average response time is under 2 minutes, with direct integration to local police departments." },
  { q: "Can I use SafeRoute without internet?", a: "Basic features like saved routes work offline. SOS requires connectivity to alert authorities." },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Message sent! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
    setLoading(false);
  };

  return (
    <motion.div 
      className="min-h-screen bg-slate-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-slate-900 to-violet-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-slate-900 rounded-2xl border border-slate-800 p-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-indigo-400" />
              Send us a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm text-slate-300 mb-2">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="john@example.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm text-slate-300 mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-none"
                  placeholder="How can we help you?"
                  required
                />
              </div>
              
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 disabled:opacity-60"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & FAQ */}
          <div className="space-y-8">
            {/* Contact Info Cards */}
            <motion.div 
              className="grid sm:grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {[
                { icon: Mail, title: "Email", value: "support@saferoute.com", color: "indigo" },
                { icon: Phone, title: "Phone", value: "+1 (555) 123-4567", color: "green" },
                { icon: MapPin, title: "Address", value: "123 Safety St, NY 10001", color: "violet" },
                { icon: Clock, title: "Hours", value: "24/7 Emergency Support", color: "blue" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="p-6 bg-slate-900 rounded-xl border border-slate-800"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ borderColor: "rgba(99, 102, 241, 0.5)" }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-${item.color}-500/20 flex items-center justify-center mb-3`}>
                    <item.icon className={`w-6 h-6 text-${item.color}-400`} />
                  </div>
                  <h3 className="text-white font-medium">{item.title}</h3>
                  <p className="text-slate-400 text-sm mt-1">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* FAQ Section */}
            <motion.div 
              className="bg-slate-900 rounded-2xl border border-slate-800 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-indigo-400" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-slate-800 last:border-0 pb-4 last:pb-0">
                    <h4 className="text-white font-medium mb-2 flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      {faq.q}
                    </h4>
                    <p className="text-slate-400 text-sm pl-7">{faq.a}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
