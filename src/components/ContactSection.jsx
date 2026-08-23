import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, GraduationCap, Code2, Database, Layout, User, ChevronDown, HelpCircle, Linkedin } from "lucide-react";
import { footerData, teamData, faqData } from "../data/site.js";
import FadeIn from "./FadeIn.jsx";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

function TeamMemberAvatar({ avatar, name }) {
  return (
    <div className="relative overflow-hidden rounded-full h-28 w-28 sm:h-32 sm:w-32 border-4 border-orange-100 shadow-lg bg-gradient-to-b from-orange-50 to-orange-100 shrink-0 transition-transform duration-300 group-hover:scale-105">
      <img
        src={avatar}
        alt={name}
        className="h-full w-full object-cover object-center"
      />
    </div>
  );
}

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [openIndex, setOpenIndex] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
    setForm(initialForm);
  };

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  const getRoleIcon = (role) => {
    if (role.includes("Full-Stack")) return Code2;
    if (role.includes("Database")) return Database;
    return Layout;
  };

  return (
    <section className="scroll-mt-20 relative bg-white pt-20 md:pt-32 pb-24 sm:pb-28 md:pb-32 lg:pb-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14 space-y-28 sm:space-y-36">
        
        {/* Part 1: Development Team (Proponents) */}
        <FadeIn>
          <div id="team" className="scroll-mt-20 space-y-12">
            <div className="mx-auto max-w-3xl text-left sm:text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                <GraduationCap className="h-4 w-4" />
                <span>Proponents</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900">
                {teamData.heading}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-neutral-800">
                {teamData.institution}
              </p>
              <p className="text-xs text-neutral-500 font-medium">
                {teamData.program}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {teamData.members.map((member, idx) => {
                const Icon = getRoleIcon(member.role);
                return (
                  <div
                    key={idx}
                    className="group flex flex-col justify-between items-center text-center rounded-3xl border border-neutral-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-brand-primary"
                  >
                    <div className="flex flex-col items-center w-full space-y-4">
                      <TeamMemberAvatar avatar={member.avatar} name={member.name} />
                      
                      <h4 className="text-base font-black text-neutral-900 leading-snug">
                        {member.name}
                      </h4>

                      <div className="flex items-center justify-center gap-1.5 rounded-xl bg-orange-50/90 px-3.5 py-2 text-[11px] font-bold text-brand-primary border border-orange-200/80 w-full leading-tight text-center shadow-2xs">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                        <span>{member.role}</span>
                      </div>
                    </div>

                    <div className="w-full flex flex-col items-center">
                      <p className="mt-6 text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4 w-full text-left sm:text-center">
                        {member.details}
                      </p>

                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-300 hover:bg-[#004182] hover:shadow-md opacity-100 sm:opacity-0 group-hover:opacity-100 sm:translate-y-2 group-hover:translate-y-0 cursor-pointer"
                          aria-label={`LinkedIn Profile of ${member.name}`}
                        >
                          <Linkedin className="h-3.5 w-3.5 fill-current" />
                          <span>LinkedIn Profile</span>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Part 2: Frequently Asked Questions */}
        <FadeIn>
          <div id="faq" className="scroll-mt-20 mx-auto max-w-4xl space-y-10">
            <div className="text-left sm:text-center space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                <HelpCircle className="h-4 w-4" />
                <span>Platform Inquiry</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-neutral-900">
                Frequently Asked Questions
              </h3>
              <p className="text-xs text-neutral-500">
                Details regarding system architecture, offline capabilities, and payment recording.
              </p>
            </div>

            <div className="space-y-4 text-left">
              {faqData.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all duration-200 hover:border-orange-300"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between p-5 text-left focus:outline-hidden focus:ring-2 focus:ring-brand-primary cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-xs sm:text-sm font-bold text-neutral-900 pr-4">
                        {faq.question}
                      </span>
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 text-brand-primary transition-transform duration-200 ${
                          isOpen ? "rotate-180 bg-brand-soft text-brand-primary" : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-neutral-100 bg-orange-50/20 px-5 py-4 text-xs leading-relaxed text-neutral-700 text-left">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Part 3: Direct Inquiry Form & Contact Info */}
        <FadeIn>
          <div id="contact" className="scroll-mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary shadow-xs">
                <Mail className="h-4 w-4" />
                <span>Get In Touch</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-neutral-900">
                Contact Us
              </h3>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-md">
                Have questions about the PawsitiveCare platform, biometric verification, or deployment options for your pet care establishment?
              </p>

              <div className="space-y-4 pt-2 text-left max-w-sm">
                <div className="flex items-center gap-3 rounded-2xl bg-white p-4 border border-neutral-200 shadow-xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-brand-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block">Official Email</span>
                    <a href={`mailto:${footerData.contactEmail}`} className="text-xs sm:text-sm font-bold text-neutral-900 hover:text-brand-primary">
                      {footerData.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white p-4 border border-neutral-200 shadow-xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-brand-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block">Institution Campus</span>
                    <span className="text-xs sm:text-sm font-bold text-neutral-900">
                      PUP San Juan Campus, Metro Manila
                    </span>
                  </div>
                </div>
              </div>


            </div>

            <div className="lg:col-span-7 relative z-10">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 pb-10 sm:pb-14 shadow-xl space-y-6 text-left">
                <div className="border-b border-neutral-100 pb-4">
                  <h4 className="text-base font-black text-neutral-900">Send an Inquiry</h4>
                  <p className="text-xs text-neutral-500 mt-1">Fill out the form below to reach the PawsitiveCare team.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1" htmlFor="firstName">
                        First Name
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        className="w-full rounded-xl border border-neutral-200 bg-white p-3 text-xs text-neutral-900 focus:border-brand-primary focus:outline-hidden shadow-xs"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1" htmlFor="lastName">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        className="w-full rounded-xl border border-neutral-200 bg-white p-3 text-xs text-neutral-900 focus:border-brand-primary focus:outline-hidden shadow-xs"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      className="w-full rounded-xl border border-neutral-200 bg-white p-3 text-xs text-neutral-900 focus:border-brand-primary focus:outline-hidden shadow-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1" htmlFor="message">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How can we assist your pet establishment?"
                      className="w-full rounded-xl border border-neutral-200 bg-white p-3 text-xs text-neutral-900 focus:border-brand-primary focus:outline-hidden shadow-xs"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary py-3.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-brand-secondary transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Inquiry</span>
                  </button>

                  {status === "sent" && (
                    <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Thank you. Your inquiry has been sent to askpawsitivecare@gmail.com.</span>
                    </div>
                  )}
                </form>
              </div>
            </div>

          </div>
        </FadeIn>

      </div>
      {/* Cat sitting at bottom-right resting nicely on the edge of the contact form section */}
      <img
        src="/assets/images/cats.webp"
        alt="Cat sitting illustration"
        className="absolute bottom-0 right-0 sm:right-4 md:right-8 lg:right-12 w-64 sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] max-h-44 sm:max-h-56 md:max-h-64 object-contain object-bottom drop-shadow-xl select-none pointer-events-none z-0"
        draggable="false"
      />
    </section>
  );
}
