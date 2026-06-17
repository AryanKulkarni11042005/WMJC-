import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, Share2, Users, Video } from 'lucide-react';
import { Container } from '../ui/Layout';
import { collegeInfo } from '../../data/siteData';

const footerLinks = {
  "Quick Links": [
    { label: "Home", to: "/" },
    { label: "About WMJC", to: "/about" },
    { label: "Admissions", to: "/admissions" },
    { label: "Facilities", to: "/facilities" },
    { label: "Gallery", to: "/gallery" },
    { label: "Contact", to: "/contact" },
    { label: "Recruitment", to: "/recruitment" },
  ],
  "Academics": [
    { label: "Science (HSC)", to: "/academics#science" },
    { label: "Commerce (HSC)", to: "/academics#commerce" },
    { label: "Computer Science", to: "/academics#cs" },
    { label: "Information Technology", to: "/academics#it" },
    { label: "Electronics", to: "/academics#electronics" },
    { label: "Examinations", to: "/academics#exams" },
    { label: "Results", to: "/academics#results" },
  ],
  "Information": [
    { label: "Academic Calendar", to: "/about#calendar" },
    { label: "Notices Board", to: "/#notices" },
    { label: "Downloads", to: "/downloads" },
    { label: "Management Committee", to: "/about#management" },
    { label: "Vice Principal's Desk", to: "/about#principal" },
    { label: "Parent-Teacher Association", to: "/faculty#pta" },
    { label: "RTI", href: "http://rti.gov.in/", external: true },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-20 pb-8">
      <Container>
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-all">
                <img src="/images/logo.png" alt="WMJC Logo" className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display='none'; }}
                />
              </div>
              <div>
                <p className="font-heading font-bold text-white text-xl">WMJC</p>
                <p className="font-body text-slate-400 text-xs tracking-wide">Wamanrao Muranjan Junior College</p>
              </div>
            </Link>
            <p className="font-body text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
              {collegeInfo.campus}. A premier institution providing quality education since {collegeInfo.established}.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-3">
              <a href={`mailto:${collegeInfo.email}`} className="flex items-center gap-3 text-sm hover:text-[#D4AF37] transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-[#D4AF37]/10 flex items-center justify-center transition-colors">
                  <Mail size={14} />
                </div>
                {collegeInfo.email}
              </a>
              <div className="flex items-start gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} />
                </div>
                <span>{collegeInfo.address}</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-8">
              {[
                { icon: Share2, label: 'Facebook', href: '#' },
                { icon: Users, label: 'Instagram', href: '#' },
                { icon: Video, label: 'YouTube', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37] flex items-center justify-center transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-6">
                {title}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-slate-400 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 group"
                      >
                        {link.label}
                        <ExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="font-body text-sm text-slate-400 hover:text-[#D4AF37] transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-slate-500 text-center sm:text-left">
              © {year} Wamanrao Muranjan Junior College. All rights reserved.
            </p>
            <p className="font-body text-xs text-slate-600 text-center">
              Managed by Raosaheb Balaram Dnyandeo Thakur Vidyamandir, Mulund [Reg. No. E-1403(B)]
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
