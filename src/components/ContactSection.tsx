import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send, CheckCircle, ArrowUpRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '3D WebGL Configurator',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="w-full relative py-32 sm:py-48 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <ScrollReveal delay={100}>
          {/* Main Enclosing Card matching reference template */}
          <div className="w-full rounded-[2.5rem] bg-white border-2 border-[#10143A]/10 p-8 sm:p-14 md:p-16 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column (Information & Contact Details) */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 pr-0 lg:pr-4">
              <div>
                {/* Top Badge */}
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#10143A]/5 border border-[#10143A]/15 mb-6">
                  <Mail className="w-3.5 h-3.5 text-[#10143A]" />
                  <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-[#10143A]">
                    HAVE AN IDEA?
                  </span>
                </div>

                {/* Main Heading */}
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-space uppercase tracking-tight text-[#10143A] leading-[0.95] mb-6">
                  LET'S PUT IT IN ORBIT.
                </h2>

                {/* Subtext */}
                <p className="text-base sm:text-lg font-jakarta font-medium text-[#10143A]/80 leading-relaxed mb-4">
                  You have the idea. We have the people, creativity and technology to help bring it to life.
                </p>

                <p className="text-sm font-jakarta font-medium text-[#10143A]/70 leading-relaxed">
                  Tell us what you're thinking. Big idea, small idea or something you haven't figured out yet — let's talk.
                </p>
              </div>

              {/* Bottom Contact Badges matching reference template */}
              <div className="pt-6 border-t-2 border-[#10143A]/10 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#E4E3DF] text-[#10143A] text-xs font-mono font-extrabold border border-[#10143A]/10">
                    <div className="w-7 h-7 rounded-full bg-[#10143A] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <span>+1 (800) 555-PLUTO</span>
                  </div>

                  <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#E4E3DF] text-[#10143A] text-xs font-mono font-extrabold border border-[#10143A]/10">
                    <div className="w-7 h-7 rounded-full bg-[#10143A] text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <span>SAN FRANCISCO, CA</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#E4E3DF] text-[#10143A] text-xs font-mono font-extrabold border border-[#10143A]/10 w-fit">
                  <div className="w-7 h-7 rounded-full bg-[#10143A] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <span>HELLO@PLUTO.COMMUNITY</span>
                </div>
              </div>
            </div>

            {/* Right Column (Form Box Card matching reference template) */}
            <div className="lg:col-span-6 w-full">
              <div className="w-full rounded-3xl bg-[#10143A] text-white p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-white/10">
                
                {submitted ? (
                  <div className="py-16 text-center flex flex-col items-center justify-center animate-fadeIn">
                    <div className="w-16 h-16 rounded-full bg-[#C5E838] text-[#10143A] flex items-center justify-center mb-6 shadow-xl">
                      <CheckCircle className="w-8 h-8 stroke-[2.5]" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-space uppercase text-white mb-3">
                      IDEA RECEIVED IN ORBIT!
                    </h3>
                    <p className="text-sm font-jakarta text-slate-300 max-w-md leading-relaxed font-medium mb-8">
                      Thank you for reaching out. Our team will review your message and reply within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', service: '3D WebGL Configurator', message: '' });
                      }}
                      className="text-xs font-mono font-extrabold text-[#C5E838] uppercase tracking-widest border-b-2 border-[#C5E838] hover:opacity-75 transition-opacity"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Input 1: Your name */}
                    <div className="flex flex-col space-y-2">
                      <label className="text-xs font-space font-extrabold uppercase tracking-wider text-slate-300">
                        Your name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full Name"
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-sm font-jakarta font-semibold text-white placeholder-slate-400 focus:outline-none focus:border-[#C5E838] focus:ring-2 focus:ring-[#C5E838]/20 transition-all"
                      />
                    </div>

                    {/* Input 2: Your Phone / Email */}
                    <div className="flex flex-col space-y-2">
                      <label className="text-xs font-space font-extrabold uppercase tracking-wider text-slate-300">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-sm font-jakarta font-semibold text-white placeholder-slate-400 focus:outline-none focus:border-[#C5E838] focus:ring-2 focus:ring-[#C5E838]/20 transition-all"
                      />
                    </div>

                    {/* Input 3: Services dropdown */}
                    <div className="flex flex-col space-y-2">
                      <label className="text-xs font-space font-extrabold uppercase tracking-wider text-slate-300">
                        Services
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#1B1F3B] border border-white/15 text-sm font-jakarta font-semibold text-white focus:outline-none focus:border-[#C5E838] focus:ring-2 focus:ring-[#C5E838]/20 transition-all cursor-pointer"
                      >
                        <option value="3D WebGL Configurator">3D WebGL & Interactive Configurator</option>
                        <option value="Full-Stack Web App">Full-Stack Digital Web App</option>
                        <option value="Kinetic Visual Identity">Kinetic Visual Identity & Branding</option>
                        <option value="Spatial Architecture">Spatial Architecture & Soundscapes</option>
                      </select>
                    </div>

                    {/* Input 4: Tell us about your project */}
                    <div className="flex flex-col space-y-2">
                      <label className="text-xs font-space font-extrabold uppercase tracking-wider text-slate-300">
                        Tell us about your project
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Brief overview of your goals..."
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-sm font-jakarta font-semibold text-white placeholder-slate-400 focus:outline-none focus:border-[#C5E838] focus:ring-2 focus:ring-[#C5E838]/20 transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button Pill with Icon Circle matching reference */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-[#10143A] font-space font-extrabold text-xs uppercase tracking-wider hover:bg-[#C5E838] hover:shadow-xl transition-all duration-300 group cursor-pointer active:scale-95"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#10143A] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Send className="w-3 h-3 text-[#C5E838]" />
                        </div>
                        <span>Submit</span>
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
