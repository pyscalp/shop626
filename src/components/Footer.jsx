import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, MapPin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';

// Map string icon names to Lucide components
const IconMap = {
  Facebook: Facebook,
  Instagram: Instagram,
  MessageCircle: MessageCircle,
  MapPin: MapPin,
  Mail: Mail,
  Phone: Phone,
};

const Footer = () => {
  return (
    <footer className="bg-primary text-text-light py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-1">
          <h3 className="text-2xl font-bold text-accent mb-4">Toko Jenazah</h3>
          <p className="text-sm">
            Mendampingi dengan hormat, melayani dengan hati. Kami hadir untuk memberikan dukungan penuh di saat-saat sulit.
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className="text-sm hover:text-accent transition-colors duration-200"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">
              <MapPin size={18} className="mr-2 text-accent" />
              Jl. Kehidupan No. 123, Kota Damai, Indonesia
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-accent" />
              (021) 1234 5678
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-accent" />
              info@tokojenazah.com
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="col-span-1">
          <h4 className="text-lg font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = IconMap[social.icon];
              return (
                IconComponent && (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-text-light hover:text-accent transition-colors duration-200"
                  >
                    <IconComponent size={24} />
                  </a>
                )
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-secondary mt-8 pt-6 text-center text-sm text-text-light">
        &copy; {new Date().getFullYear()} Toko Jenazah. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;