import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    idea: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="relative pt-32 pb-24 bg-[#E4E3DF] text-[#1B1F3B] border-t border-[#1B1F3B]/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest block mb-3">
                // TRANSMISSION STATION
              </span>

              <h2 className="text-5xl sm:text-7xl font-extrabold font-space tracking-tight text-[#1B1F3B] uppercase leading-none">
                WHAT'S YOUR NEXT IDEA?
              </h2>

              <p className="text-base font-jakarta font-medium text-[#1B1F3B]/75 mt-6 leading-relaxed">
                Tell us what you're building. We'll figure out how to bring it to life.
              </p>
            </div>

            <div className="mt-12 space-y-4">
              <div className="pt-4 border-t border-[#1B1F3B]/20">
                <span className="text-[10px] font-mono font-bold text-[#1B1F3B]/60 uppercase block">DIRECT EMAIL</span>
                <a href="mailto:hello@pluto.community" className="text-lg font-space font-bold text-[#1B1F3B] hover:opacity-70 transition-opacity">
                  hello@pluto.community
                </a>
              </div>

              <div className="pt-4 border-t border-[#1B1F3B]/20">
                <span className="text-[10px] font-mono font-bold text-[#1B1F3B]/60 uppercase block">LOCATION</span>
                <span className="text-sm font-jakarta text-[#1B1F3B]">San Francisco • Tokyo • London • Global Guild</span>
              </div>
            </div>
          </div>

          {/* Right Form Column: Minimal Underline Style Inputs (No Boxed Inputs per prompt) */}
          <div className="lg:col-span-7">
            {formSubmitted ? (
              <div className="py-16 text-center animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[#1B1F3B] text-white flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <CheckCircle2 className="w-8 h-8 text-[#A9D9D4]" />
                </div>
                <h3 className="text-3xl font-extrabold font-space text-[#1B1F3B] uppercase tracking-tight">
                  TRANSMISSION RECEIVED
                </h3>
                <p className="text-sm font-jakarta text-[#1B1F3B]/80 mt-3 max-w-md mx-auto">
                  Your message has entered PLUTO's orbital queue. We will respond within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ name: '', email: '', company: '', idea: '' });
                  }}
                  className="btn-pill-navy mt-8"
                >
                  <span>SEND ANOTHER</span>
                  <div className="icon-badge">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest mb-1">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Orion Vance"
                      className="input-underline"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest mb-1">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. orion@studio.io"
                      className="input-underline"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest mb-1">
                    PROJECT / COMPANY
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Chronos Labs"
                    className="input-underline"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#1B1F3B]/60 uppercase tracking-widest mb-1">
                    TELL US ABOUT YOUR IDEA *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.idea}
                    onChange={(e) => setFormData({ ...formData, idea: e.target.value })}
                    placeholder="Describe your vision, timeline, or key objectives..."
                    className="input-underline"
                  />
                </div>

                <div className="pt-6">
                  <button type="submit" className="btn-pill-navy w-full justify-between py-4">
                    <span>SEND TRANSMISSION</span>
                    <div className="icon-badge">
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
