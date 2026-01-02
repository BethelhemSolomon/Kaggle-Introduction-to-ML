import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Committees', href: '/committees' },
    { label: 'Program', href: '/program' },
    { label: 'Speakers', href: '/speakers' },
    { label: 'FAQ', href: '/faq' },
  ];

  const resources = [
    { label: 'Registration', href: '/registration' },
    { label: 'Submit Abstract', href: '/abstract' },
    { label: 'Venue & Travel', href: '/venue' },
  ];

  return (
    <footer  className="bg-gradient-to-br from-primary-actual to-accent-actual text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="mb-4 text-white font-semibold text-lg">AWS-2026</h3>
            <p className="mb-4 text-white/90">
              The First Africa Water Security Conference - Towards a Water-Secure and Resilient Africa
            </p>
            <div className="flex space-x-3">
              {[ 
                { href: "https://www.facebook.com/AddisAbabaUniversity", icon: Facebook, label: "Facebook" },
                { href: "https://twitter.com/AddisAbabaUni", icon: Twitter, label: "Twitter" },
                { href: "https://www.linkedin.com/school/addis-ababa-university/", icon: Linkedin, label: "LinkedIn" },
                { href: "https://www.instagram.com/addisababauniversity/", icon: Instagram, label: "Instagram" },
                { href: "https://www.youtube.com/@AddisAbabaUniversity", icon: Youtube, label: "YouTube" }
              ].map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="text-white hover:text-white/80 transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/90 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 text-white font-semibold">Resources</h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/90 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-white font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0 text-white" />
                <div className="text-white/90">
                  <div>feleke.zewge@aau.edu.et</div>
                  <div>yitayewb2011@gmail.com</div>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0 text-white" />
                <span className="text-white/90">+251-118122976</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-white" />
                <div className="text-white/90 text-sm">
                  <div>AAU 4Kilo Campus</div>
                  <div>Africa Center of Excellence for Water Management</div>
                  <div>College of Natural and Computational Sciences</div>
                  <div>Digital Library Bld. 4th Floor, R.N. 403</div>
                  <div>P.O.Box – 1176</div>
                  <div>Addis Ababa, Ethiopia</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/80">
          <p>&copy; 2025 AWS-2026. All rights reserved. | Addis Ababa University</p>
        </div>
      </div>
    </footer>
  );
}
