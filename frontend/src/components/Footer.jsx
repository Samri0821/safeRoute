import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Shield, Mail, Phone, MapPin, Heart, 
  Globe, Share2, MessageCircle, Users
} from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", path: "/features" },
    { label: "Routes", path: "/routes" },
    { label: "Tracking", path: "/tracking" },
    { label: "SOS Alerts", path: "#" },
  ],
  company: [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Careers", path: "#" },
    { label: "Press Kit", path: "#" },
  ],
  resources: [
    { label: "Help Center", path: "#" },
    { label: "Safety Tips", path: "#" },
    { label: "Community", path: "#" },
    { label: "Blog", path: "#" },
  ],
  legal: [
    { label: "Privacy Policy", path: "#" },
    { label: "Terms of Service", path: "#" },
    { label: "Cookie Policy", path: "#" },
  ],
};

const socialLinks = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: Share2, href: "#", label: "Social" },
  { icon: MessageCircle, href: "#", label: "Chat" },
  { icon: Users, href: "#", label: "Community" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">SafeRoute</span>
            </Link>
            <p className="text-slate-400 text-sm mb-4 max-w-xs">
              Empowering women to travel safely with intelligent routing, live tracking, and emergency response.
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:support@saferoute.com" className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors">
                <Mail className="w-4 h-4" />
                support@saferoute.com
              </a>
              <a href="tel:+15551234567" className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </a>
              <p className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                123 Safety St, NY 10001
              </p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm flex items-center gap-1">
            © 2024 SafeRoute. Made with <Heart className="w-4 h-4 text-red-400 fill-current" /> for your safety.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-500/20 hover:text-indigo-400 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
