import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import {
  FOOTER_CORE_LINKS,
  FOOTER_EXPLORE_LINKS,
  SHOWCASE_CARDS,
} from '../../data/homeContent';
import { Button } from '../ui/Button';

export function Footer() {
  const [enquiry, setEnquiry] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!enquiry.firstName.trim() || !enquiry.email.trim()) {
      toast.error('Please enter your first name and email address.');
      return;
    }
    toast.success('Thank you. Our CareClock team will be in touch shortly.');
    setEnquiry({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error('Please enter your email address.');
      return;
    }
    toast.success('Subscribed to CareClock care notes.');
    setNewsletterEmail('');
  };

  return (
    <footer id="contact" className="w-full bg-white">
      {/* Dual Showcase Cards — mirrors Paper Marylebone / Beaconsfield band */}
      <div className="w-full px-6 md:px-[50px]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 md:grid-cols-2">
          {SHOWCASE_CARDS.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="group relative flex min-h-[380px] md:min-h-[480px] flex-col justify-end overflow-hidden border border-body/60 bg-cream-dark p-10 text-center"
            >
              <img
                src={card.image}
                alt={card.imageAlt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-ink/30 transition-colors duration-300 group-hover:bg-ink/40" />
              <div className="relative z-10 flex flex-col items-center gap-2">
                <h3 className="font-serif text-[40px] md:text-[46px] font-medium leading-none text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
                  {card.title}
                </h3>
                <p className="font-sans text-[14px] font-light text-cream/95 max-w-[340px]">
                  {card.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Footer Surface — exact Paper #F4EFE9 surface */}
      <div className="mt-[50px] w-full bg-cream px-6 md:px-[50px]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 pt-[55px] pb-[55px] lg:grid-cols-2 lg:gap-16">
          {/* Left: Enquiry Form */}
          <div className="flex flex-col gap-5">
            <span className="font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-ink">
              CareClock
            </span>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[1.8px] text-body">
              Enquire or Request Caregiver Support
            </p>

            <form onSubmit={handleEnquirySubmit} className="mt-1 flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[150px_1fr] sm:items-end sm:gap-5">
                <label
                  htmlFor="footer-first-name"
                  className="font-sans text-[15px] font-light text-ink pb-2"
                >
                  First Name:
                </label>
                <input
                  id="footer-first-name"
                  type="text"
                  placeholder="First Name"
                  value={enquiry.firstName}
                  onChange={(e) =>
                    setEnquiry((prev) => ({ ...prev, firstName: e.target.value }))
                  }
                  className="h-[40px] w-full border-b border-white bg-transparent font-sans text-[15px] font-light text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[150px_1fr] sm:items-end sm:gap-5">
                <label
                  htmlFor="footer-last-name"
                  className="font-sans text-[15px] font-light text-ink pb-2"
                >
                  Last Name:
                </label>
                <input
                  id="footer-last-name"
                  type="text"
                  placeholder="Last Name"
                  value={enquiry.lastName}
                  onChange={(e) =>
                    setEnquiry((prev) => ({ ...prev, lastName: e.target.value }))
                  }
                  className="h-[40px] w-full border-b border-white bg-transparent font-sans text-[15px] font-light text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[150px_1fr] sm:items-end sm:gap-5">
                <label
                  htmlFor="footer-email"
                  className="font-sans text-[15px] font-light text-ink pb-2"
                >
                  Your Email:
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Email Address"
                  value={enquiry.email}
                  onChange={(e) =>
                    setEnquiry((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="h-[40px] w-full border-b border-white bg-transparent font-sans text-[15px] font-light text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[150px_1fr] sm:items-end sm:gap-5">
                <label
                  htmlFor="footer-phone"
                  className="font-sans text-[15px] font-light text-ink pb-2"
                >
                  Your Phone:
                </label>
                <input
                  id="footer-phone"
                  type="tel"
                  placeholder="+1 (555) 234-5678"
                  value={enquiry.phone}
                  onChange={(e) =>
                    setEnquiry((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="h-[40px] w-full border-b border-white bg-transparent font-sans text-[15px] font-light text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[150px_1fr] sm:items-start sm:gap-5 pt-2">
                <label
                  htmlFor="footer-message"
                  className="font-sans text-[15px] font-light text-ink pt-1"
                >
                  Your Message:
                </label>
                <textarea
                  id="footer-message"
                  rows={3}
                  placeholder="Tell us about your medication schedule or clinic needs"
                  value={enquiry.message}
                  onChange={(e) =>
                    setEnquiry((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="w-full resize-none border-b border-white bg-transparent font-sans text-[15px] font-light text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                />
              </div>

              <div className="pt-3">
                <Button type="submit">Send Message</Button>
              </div>
            </form>
          </div>

          {/* Right: Newsletter + Link Columns + Contact */}
          <div className="flex flex-col justify-between gap-10 lg:pt-8">
            <div className="flex flex-col gap-4">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[1.8px] text-body">
                Considered Care Notes Straight to Your Inbox
              </p>
              <p className="font-sans text-[14px] font-light text-body">
                Adherence guidance · Medication safety · Clinical updates
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <label
                  htmlFor="newsletter-email"
                  className="font-sans text-[14px] font-light text-ink whitespace-nowrap pb-2"
                >
                  Your Email:
                </label>
                <div className="flex flex-1">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="Email Address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="h-[40px] w-full border-b border-ink/40 bg-transparent px-1 font-sans text-[14px] font-light text-ink placeholder:text-ink/50 focus:border-ink focus:outline-none"
                  />
                  <Button type="submit" className="shrink-0 px-6 py-[10px]">
                    Sign Up
                  </Button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div>
                <h4 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-ink">
                  Core Features
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {FOOTER_CORE_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="font-sans text-[14px] font-light text-body hover:text-ink transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-ink">
                  Explore
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {FOOTER_EXPLORE_LINKS.map((link) => (
                    <li key={link.label}>
                      {link.to.startsWith('/#') ? (
                        <a
                          href={link.to}
                          className="font-sans text-[14px] font-light text-body hover:text-ink transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="font-sans text-[14px] font-light text-body hover:text-ink transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-ink">
                  Contact
                </h4>
                <ul className="flex flex-col gap-3 font-sans text-[13px] font-light text-body">
                  <li className="flex items-start gap-2.5">
                    <Mail size={15} className="mt-0.5 shrink-0 text-ink" />
                    <span>support@careclock.app</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone size={15} className="mt-0.5 shrink-0 text-ink" />
                    <span>+1 (800) 555-0194</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-ink" />
                    <span>Timezone-aware cloud platform, worldwide</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock size={15} className="mt-0.5 shrink-0 text-ink" />
                    <span>
                      Monday – Saturday
                      <br />
                      08:00 – 20:00
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 border-t border-divider py-6 text-[12px] font-light text-muted sm:flex-row">
          <p className="uppercase tracking-[1px]">© 2026 CareClock. Patient Adherence Platform.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/philosophy" className="hover:text-ink transition-colors">
              Privacy &amp; Data Integrity
            </Link>
            <Link to="/history" className="hover:text-ink transition-colors">
              Clinical Records
            </Link>
            <Link to="/dashboard" className="hover:text-ink transition-colors">
              Accessibility Statement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
