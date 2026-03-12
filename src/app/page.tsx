"use client"

import Link from "next/link"
import Image from "next/image"
import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import { useState } from "react"

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    { q: "How does the process work?", a: "Simple. 1) Fill the form with your project details, 2) We build it with expert review, 3) You download and submit. 5-7 days standard total." },
    { q: "How much does it cost?", a: "Academic Reports: ₹2,399. Technical Project: from ₹3,499. The Ultimate: from ₹5,499. Priority add-ons available for faster delivery." },
    { q: "Is the work plagiarism-free?", a: "100% Yes. All work is built from scratch specifically for you. We use Turnitin/Copyscape to verify. One free rectification window guaranteed." },
    { q: "What if I'm not satisfied?", a: "One dedicated rectification window is provided post-handover to ensure full expectations are met. Subsequent updates are billed separately." },
    { q: "Can I communicate with the team?", a: "Yes! Use our contact form to get connected. Direct communication during your project window." },
    { q: "What if I need it urgently?", a: "Express Delivery (2-3 days) is +25%. Urgent Delivery (24 hours) is +50%–100% upcharge. Subject to slot availability." },
    { q: "Do you provide support after delivery?", a: "Yes, you get one dedicated rectification window after handover to resolve any issues or adjustments." },
    { q: "What about confidentiality?", a: "Your project details are confidential. We sign NDA. Work is deleted after delivery (optional: keep in archive)." },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-hidden">
      <Navigation />

      <main>
        {/* SECTION 1: HERO */}
        <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-4 overflow-hidden bg-white">
          <div className="absolute top-0 right-0 -z-10 w-full h-full max-w-lg pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary-light rounded-full blur-[100px] opacity-70"></div>
          </div>
          
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-[36px] md:text-[56px] lg:text-7xl font-black font-heading tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Got a Project Due Soon?<br/>We'll Handle It.
              </h1>
              
              <h2 className="text-lg md:text-xl font-medium text-slate-500 mb-4 max-w-xl">
                Code. Reports. Research. Done in days — not weeks. 500+ students submitted on time.
              </h2>
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-danger/10 border border-danger/20 mb-8 text-xs font-bold text-danger">
                🔴 Only 3 project slots open this week
              </div>
              
              <div className="flex flex-col gap-4">
                <Link
                  href="#services"
                  className="px-8 py-0 w-max h-button bg-primary text-white font-bold rounded-button shadow-card flex items-center justify-center text-[14px]"
                >
                  Claim My Slot &rarr;
                </Link>
                <div className="flex items-center text-xs sm:text-sm text-slate-500 font-medium whitespace-nowrap overflow-x-auto">
                  ✓ 500+ students served &nbsp;|&nbsp; ⭐ 4.9/5 rating &nbsp;|&nbsp; 98% on-time delivery
                </div>
              </div>
            </div>
            
            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
               {/* 3D Illustration placeholder */}
               <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                  <Image 
                    src="/images/student_laptop_ai.png" 
                    alt="Expert Project Help for Students" 
                    fill 
                    className="object-cover"
                    priority
                  />
               </div>
            </div>
          </div>
        </section>

        {/* SECTION 1.1: STATS STRIP (MOVED FROM WHY CHOOSE) */}
        <section className="bg-slate-900 py-10 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">500+</div>
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Students Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">4.9/5</div>
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">⭐ Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">98%</div>
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">On-Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">24/7</div>
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">7 Days</div>
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Post-Delivery</div>
            </div>
          </div>
        </section>

        {/* SECTION 2: HOW IT WORKS */}
        <section id="process" className="py-24 px-4 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 reveal">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">How It Works</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Simplifying your project journey in three easy steps.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-[#d1ecf1] p-8 rounded-card border border-[#e0e0e0] shadow-soft">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-sm">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Step 1</div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">Describe Your Project</h3>
                <p className="text-slate-700 leading-relaxed text-[15px]">
                  Tell us about your Technical Project. Upload files, requirements, deadline. Simple form, takes 5 minutes.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#d1ecf1] p-8 rounded-card border border-[#e0e0e0] shadow-soft relative md:translate-y-4">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-sm">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Step 2</div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">We Build & Review</h3>
                <p className="text-slate-700 leading-relaxed text-[15px]">
                  Our experts build your project from scratch. Quality review included. Standard 5-7 day turnaround.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-[#d4edda] p-8 rounded-card border border-[#e0e0e0] shadow-soft md:translate-y-8">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-sm">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Step 3</div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">Download & Submit</h3>
                <p className="text-slate-700 leading-relaxed text-[15px]">
                  Get complete project code + documentation. 7 days of support. 100% original work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: SERVICES */}
        <section id="services" className="py-28 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="w-full bg-amber-50 border border-amber-100 rounded-lg p-4 mb-12 text-center text-amber-800 font-medium">
              ⏳ High demand this week — most students book 3–4 days before their deadline. Don't wait.
            </div>
            
            <div className="text-center mb-16 reveal">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Services & Pricing</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Expert solutions tailored for academic excellence.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="bg-white p-6 rounded-card border border-slate-200 shadow-soft flex flex-col relative overflow-hidden">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-6">📄</div>
                <h3 className="text-lg font-bold font-heading text-slate-900 mb-1">Academic Report</h3>
                <div className="text-3xl font-black text-slate-900 mb-6">₹2,399</div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-blue-500 font-bold">✓</span> Professional write-up</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-blue-500 font-bold">✓</span> Research backed</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-blue-500 font-bold">✓</span> Plagiarism-free</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-blue-500 font-bold">✓</span> One rectification window</li>
                </ul>
                <a href="#contact-form" className="w-full h-button rounded-button border-2 border-blue-500 text-blue-600 font-bold text-[14px] flex items-center justify-center">
                  Claim My Slot
                </a>
              </div>

              {/* Service 2 - ENHANCED */}
              <div className="bg-slate-900 p-6 rounded-card border-none shadow-2xl flex flex-col relative md:-translate-y-4 z-10" style={{ boxShadow: '0 0 0 2px #6366f1, 0 0 24px rgba(99,102,241,0.3)' }}>
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider z-20 shadow-lg">
                  327 orders this month
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl mb-6 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-1">Core Project Build</h3>
                <div className="text-3xl font-black text-white mb-1">from ₹3,499</div>
                <div className="text-xs text-slate-400 mb-5">Price varies by complexity</div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-indigo-400 font-bold">✓</span> Full core code</li>
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-indigo-400 font-bold">✓</span> Basic documentation</li>
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-indigo-400 font-bold">✓</span> Any CS/Engineering domain</li>
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-indigo-400 font-bold">✓</span> Tested execution</li>
                </ul>
                <a href="#contact-form" className="w-full h-button rounded-button bg-indigo-600 text-white font-bold text-[14px] flex items-center justify-center hover:bg-indigo-700 transition-colors">
                  Get It Done &rarr;
                </a>
              </div>

              {/* Service 3 */}
              <div className="bg-white p-6 rounded-card border border-slate-200 shadow-soft flex flex-col relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Premium</div>
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl mb-6">🎁</div>
                <h3 className="text-lg font-bold font-heading text-slate-900 mb-1">The Ultimate</h3>
                <div className="text-3xl font-black text-slate-900 mb-1">from ₹5,499</div>
                <div className="text-xs text-slate-500 mb-5">Code + Report + Everything</div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-primary font-bold">✓</span> Advanced Technical Code</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-primary font-bold">✓</span> Complete Academic Report</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-primary font-bold">✓</span> Priority Support Queue</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-primary font-bold">✓</span> Full Setup Assistance</li>
                </ul>
                <a href="#contact-form" className="w-full h-button rounded-button border-2 border-primary text-primary font-bold text-[14px] flex items-center justify-center">
                  Claim My Slot
                </a>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto mt-12 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">⏰ Deadline-Driven Pricing (Add-ons)</h4>
                <div className="grid sm:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <div className="font-bold text-sm text-slate-900">Standard (5–7 Days)</div>
                        <div className="text-xs text-slate-500 mt-1">Base Price (Stress-Free)</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-orange-100">
                        <div className="font-bold text-sm text-orange-600">Express (2–3 Days)</div>
                        <div className="text-xs text-slate-500 mt-1">+25% Upcharge (Priority Queue)</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-danger/20">
                        <div className="font-bold text-sm text-danger">Urgent (24 Hours)</div>
                        <div className="text-xs text-slate-500 mt-1">+50%–100% Upcharge (Top Priority)</div>
                    </div>
                </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: WHY CHOOSE US */}
        <section className="py-24 px-4 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="reveal">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-6">Why Choose Projexo</h2>
              <p className="text-lg text-slate-600 mb-10">We deliver peace of mind along with top-tier project code.</p>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                <div className="flex gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mt-1"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Fast Delivery</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Get your project in 5-7 days. Express and Urgent options available.</p>
                  </div>
                </div>
                <div className="flex gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mt-1"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Expert Team</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Engineering & CS specialists, 5+ years experience. All work reviewed by experts.</p>
                  </div>
                </div>
                <div className="flex gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mt-1"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Quality Guarantee</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">100% original code, from scratch. Plagiarism-free, quality-tested.</p>
                  </div>
                </div>
                <div className="flex gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mt-1"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Affordable</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Best prices for expert help. Student-friendly pricing without hidden fees.</p>
                  </div>
                </div>
                <div className="flex gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mt-1"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Dedicated Support</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">24/7 WhatsApp support. We help you until your final submission.</p>
                  </div>
                </div>
                <div className="flex gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-2xl mt-1"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">100% Transparent</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">No hidden costs, fixed pricing. See exactly what you're getting upfront.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4.1: MID-PAGE CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-slate-900 to-primary text-white text-center">
          <div className="max-w-4xl mx-auto reveal">
            <h2 className="text-3xl md:text-4xl font-black font-heading mb-6">
              Most students who miss deadlines wish they'd reached out 3 days earlier.
            </h2>
            <p className="text-xl text-slate-300 mb-10">
              Takes 2 minutes to describe your project. We'll tell you if we can help.
            </p>
            <Link 
              href="#contact-form" 
              className="px-10 py-4 bg-white text-primary font-bold rounded-button shadow-xl hover:bg-slate-50 transition-all inline-block text-lg"
            >
              Tell Us Your Project &rarr;
            </Link>
          </div>
        </section>

        {/* SECTION 5: SUCCESS STORIES */}
        <section id="testimonials" className="py-24 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Success Stories</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Hear from students who nailed their submissions.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Rahul K.",
                  college: "Tier-1 Engineering Institute - 3rd Year",
                  quote: "I had 4 days left and zero code written. Projexo delivered clean, working code with full documentation a full day early. My professor asked me to present it to the class.",
                  type: "Technical Project"
                },
                {
                  name: "Priya S.",
                  college: "Leading Private University - 2nd Year",
                  quote: "I was honestly skeptical. Paid, half-expected generic output. Got the exact opposite — structured research, proper citations, matched my university format. Submitted with zero changes.",
                  type: "Research Paper"
                },
                {
                  name: "Arjun M.",
                  college: "Engineering College, Bangalore - 4th Year",
                  quote: "The team didn't just send code — they explained each section so I could answer my viva. That was the part I didn't expect and it made all the difference.",
                  type: "Project Report"
                }
              ].map((review, i) => (
                <div key={i} className="bg-[#fafafa] p-6 rounded-card border border-[#e0e0e0] flex flex-col reveal">
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(star => <span key={star} className="text-[#ffc107]">★</span>)}
                  </div>
                  <p className="italic text-slate-700 text-lg mb-6 flex-1 leading-relaxed">
                    "{review.quote}"
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-lg">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{review.name}</h4>
                      <p className="text-xs text-slate-500">{review.college}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold text-primary bg-primary-light px-2 py-0.5 rounded">{review.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ */}
        <section id="faq" className="py-24 px-4 bg-white relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-16 reveal">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Frequently Asked Questions</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
              <p className="text-lg text-slate-600">Got questions? We've got answers. If you can't find what you're looking for, <a href="#contact" className="text-primary font-bold hover:underline">reach out directly.</a></p>
            </div>

            <div className="space-y-4 reveal">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`border transition-all duration-300 rounded-2xl ${openFaq === index ? 'border-primary/20 bg-primary/[0.02] shadow-sm' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex gap-4 items-center focus:outline-none"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${openFaq === index ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                      <span className="text-xs font-bold font-heading">Q</span>
                    </div>
                    <span className={`font-bold flex-1 text-[16px] leading-snug ${openFaq === index ? 'text-slate-900' : 'text-slate-700'}`}>
                      {faq.q}
                    </span>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-primary/10 text-primary rotate-180' : 'bg-slate-50 text-slate-300'}`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </span>
                  </button>
                  <div 
                    className={`px-18 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-60 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="pl-12 pr-6">
                      <p className="text-slate-600 text-[15px] leading-relaxed border-l-2 border-primary/20 pl-4">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-slate-900 rounded-3xl text-center reveal overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary blur-[60px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
                <h4 className="text-white font-bold text-lg mb-2 relative z-10">Still have more specific questions?</h4>
                <p className="text-slate-400 text-sm mb-6 relative z-10">Our experts usually reply to project queries within 15–30 minutes.</p>
                <div className="flex flex-wrap justify-center gap-4 relative z-10">
                    <a href="https://wa.me/919876543210" className="px-6 py-2.5 bg-white text-slate-900 font-bold rounded-full text-sm hover:bg-slate-50 transition-colors">Chat on WhatsApp</a>
                    <a href="#contact" className="px-6 py-2.5 bg-white/10 text-white font-bold rounded-full border border-white/10 text-sm hover:bg-white/20 transition-colors">Use Contact Form</a>
                </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: ABOUT US (REPOSITIONED) */}
        <section id="about" className="py-24 px-4 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto text-center reveal">
            <h2 className="text-3xl font-black font-heading text-slate-900 mb-8">Our Mission</h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Built by engineers who've been through deadline panic themselves. Projexo exists to make sure no student fails because of complexity, time, or lack of guidance.
            </p>
            <div className="grid sm:grid-cols-3 gap-8 text-left mt-12 pt-12 border-t border-slate-100">
                <div className="flex items-start gap-3"><span className="text-xl">🎯</span> <div><strong className="text-slate-900">Quality First</strong><p className="text-slate-500 text-sm">No compromises on work.</p></div></div>
                <div className="flex items-start gap-3"><span className="text-xl">💡</span> <div><strong className="text-slate-900">Expert Review</strong><p className="text-slate-500 text-sm">Each project verified.</p></div></div>
                <div className="flex items-start gap-3"><span className="text-xl">💰</span> <div><strong className="text-slate-900">Fair Pricing</strong><p className="text-slate-500 text-sm">Tailored for students.</p></div></div>
            </div>
          </div>
        </section>
        {/* SECTION 8: CONTACT US */}
        <section id="contact" className="py-24 px-4 bg-slate-900 text-white relative">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-black font-heading mb-8">Get in Touch</h2>
              
              <div className="space-y-10">
                <div className="bg-white/5 border border-white/10 p-6 rounded-card hover:bg-white/10 transition-colors">
                    <h4 className="font-bold text-lg mb-1 flex items-center gap-2"><span className="text-xl">📧</span> Email Support</h4>
                    <p className="text-slate-400 text-sm mb-3">Best for detailed queries and file uploads. Response within 1 hour.</p>
                    <a href="mailto:ur.projexo@gmail.com" className="text-primary-light font-bold hover:underline">ur.projexo@gmail.com</a>
                </div>
                
                <div className="bg-primary/10 border border-primary/30 p-6 rounded-card relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary blur-[50px] opacity-20 rounded-full"></div>
                    <h4 className="font-bold text-lg mb-1 flex items-center gap-2 relative z-10"><span className="text-xl"><svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></span> Quick Quote Form</h4>
                    <p className="text-slate-300 text-sm mb-4 relative z-10">Use our integrated form to describe your project. We typically reply in minutes.</p>
                    <a href="#contact-form" className="inline-flex items-center gap-2 h-button px-6 bg-primary text-white font-bold rounded-button hover:bg-primary-dark transition-colors relative z-10 shadow-lg shadow-primary/20">
                        Get a Quote
                    </a>
                </div>
                
                <div className="bg-danger/10 border border-danger/30 p-4 rounded-lg flex gap-4 items-start">
                    <span className="text-2xl">🚨</span>
                    <div>
                        <h4 className="font-bold text-danger mb-1">24/7 Emergency Support Available</h4>
                        <p className="text-sm text-slate-300">Urgent issue before submission? Use our contact form to get priority routing.</p>
                    </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div id="contact-form" className="bg-white p-8 md:p-10 rounded-card shadow-xl text-slate-900">
                <h3 className="text-2xl font-bold font-heading mb-6">Send a Message</h3>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Name *</label>
                        <input type="text" placeholder="John Doe" className="w-full h-input px-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm" required />
                    </div>

                    <div>
                        <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">WhatsApp Number *</label>
                        <input type="tel" placeholder="+91 98765 43210" className="w-full h-input px-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm" required />
                    </div>
                    
                    <div>
                        <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Tell us your project + deadline *</label>
                        <textarea placeholder="e.g. I need a python script by Friday..." rows={4} className="w-full p-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm resize-none" required></textarea>
                    </div>
                    
                    <button type="submit" className="w-full h-button bg-primary text-white font-bold rounded-button hover:bg-primary-dark transition-all shadow-md">
                        Get My Free Quote &rarr;
                    </button>
                    
                    <p className="text-center text-[10px] text-slate-400 mt-4">We respect your privacy. Details are never shared.</p>
                </form>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919876543210?text=Hi%2C+I+need+help+with+my+project" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="absolute -inset-1 bg-green-500 rounded-full animate-ping opacity-25 group-hover:opacity-50 transition-opacity"></div>
        <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.436 5.628 1.436h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </div>
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-3 py-1.5 rounded-lg shadow-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-100">
          Chat with us now
        </div>
      </a>

      {/* Scroll Reveal Logic */}
      <script dangerouslySetInnerHTML={{ __html: `
        document.addEventListener('DOMContentLoaded', function() {
          const reveals = document.querySelectorAll('.reveal');
          const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('active');
              }
            });
          }, { threshold: 0.1 });
          reveals.forEach(el => observer.observe(el));
        });
      `}} />
    </div>
  );
}
