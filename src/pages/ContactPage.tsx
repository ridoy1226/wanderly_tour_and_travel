import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Headphones } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const settings = StorageService.getSiteSettings();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Trip planning');
  const [message, setMessage] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const res = StorageService.createContactMessage({
      fullName: name,
      email,
      phone,
      subject,
      message
    });

    if (res.success) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 8000);
    } else {
      setError(res.error || 'Failed to send message.');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Page Banner */}
      <section className="page-banner-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-slate-200">Contact Us</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            Connect With Our Team
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Have questions about tour itineraries, seasonal weather, or corporate group bookings? Reach our travel desk in Dhaka.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Office & Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
                Headquarters
              </span>
              <h2 className="text-2xl font-bold text-slate-950 font-display">
                Dhaka Travel & Concierge Center
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Office Address</p>
                <p className="text-sm font-bold text-slate-900 mt-1 font-display">{settings.officeAddress}</p>
                <p className="text-xs text-slate-500 mt-0.5">Floor 4, Suite 402, Gulshan Avenue</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Direct Phones</p>
                <p className="text-sm font-bold text-slate-900 mt-1 font-display">{settings.phone}</p>
                <p className="text-xs text-emerald-600 font-semibold mt-0.5">WhatsApp / Hotline: {settings.whatsapp}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Official Email</p>
                <p className="text-sm font-bold text-slate-900 mt-1 font-display">{settings.email}</p>
                <p className="text-xs text-slate-500 mt-0.5">Inquiries answered within 4 business hours</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Operational Hours</p>
                <p className="text-sm font-bold text-slate-900 mt-1 font-display">{settings.workingHours}</p>
                <p className="text-xs text-slate-500 mt-0.5">Emergency desk open 24/7/365 for on-ground travelers</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-7 sm:p-10 border border-slate-200/80 shadow-xs">
            <div className="mb-8">
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
                Direct Inquiries
              </span>
              <h2 className="text-2xl font-bold text-slate-950 font-display">
                Send Us a Note
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Fill in the details below and a tour specialist will get back to you promptly.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl p-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold font-display">Message Delivered</h3>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  Thank you for reaching out to Wanderly Travel Co. Our team in Dhaka will review your note and respond via email or phone.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tanvir Ahmed"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1700 000000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                      Subject *
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none bg-white cursor-pointer"
                    >
                      <option value="Trip planning">Trip Planning & Quote</option>
                      <option value="Booking inquiry">Existing Reservation Status</option>
                      <option value="Custom itinerary">Custom Group / Corporate Event</option>
                      <option value="Partnership">Hotel & Guide Partnership</option>
                      <option value="Feedback">Customer Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your trip dates, preferred destination, traveler count..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                {error && (
                  <p className="text-xs text-rose-600 font-semibold">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-colors text-xs cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message to Dhaka Desk</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </div>
  );
};
