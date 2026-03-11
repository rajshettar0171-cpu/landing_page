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
    { q: "How much does it cost?", a: "Academic Reports: ₹2,399. AI/ML Core: from ₹3,499. The Ultimate: from ₹5,499. Priority add-ons available for faster delivery." },
    { q: "Is the work plagiarism-free?", a: "100% Yes. All work is built from scratch specifically for you. We use Turnitin/Copyscape to verify. Money-back guarantee if plagiarized." },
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-6 text-xs font-bold text-slate-600">
                <span className="text-successText">✓ Used by 500+ students</span> | ⭐ 4.9/5 rating
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black font-heading tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Write Better.<br/>Build Better.<br/>
                <span className="text-primary">Submit Smarter.</span>
              </h1>
              
              <h2 className="text-xl md:text-2xl font-semibold text-slate-700 mb-4">
                Expert AI/ML project help. Fast delivery. Affordable prices.
              </h2>
              
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Get your AI project done in 5-7 days. Express and Urgent options available.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#services"
                  className="px-8 py-0 h-button bg-primary text-white font-bold rounded-button shadow-card flex items-center justify-center text-[14px]"
                >
                  Get Started Now
                </Link>
                <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs">👨‍🎓</div>
                    <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white flex items-center justify-center text-xs">👩‍🎓</div>
                    <div className="w-8 h-8 rounded-full bg-primary-light border-2 border-white flex items-center justify-center text-xs text-primary">+</div>
                  </div>
                  Join 500+ students
                </div>
              </div>
            </div>
            
            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
               {/* 3D Illustration placeholder */}
               <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                  <Image 
                    src="/images/student_laptop_ai.png" 
                    alt="Student AI Project Development" 
                    fill 
                    className="object-cover"
                    priority
                  />
               </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: HOW IT WORKS */}
        <section id="process" className="py-24 px-4 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">How It Works</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Simplifying your project journey in three easy steps.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-[#d1ecf1] p-8 rounded-card border border-[#e0e0e0] shadow-soft">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-sm">
                  📝
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Step 1</div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">Describe Your Project</h3>
                <p className="text-slate-700 leading-relaxed text-[15px]">
                  Tell us about your AI/ML project. Upload files, requirements, deadline. Simple form, takes 5 minutes.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#d1ecf1] p-8 rounded-card border border-[#e0e0e0] shadow-soft relative md:translate-y-4">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-sm">
                  🔨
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
                  ✅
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
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Services & Pricing</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Expert solutions tailored for academic excellence.</p>
              <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-full border border-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-warning animate-pulse"></span>
                <span className="text-sm font-semibold text-slate-700">4/5 slots available today</span>
              </div>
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
                  Get a Quote
                </a>
              </div>

              {/* Service 2 */}
              <div className="bg-white p-6 rounded-card border border-slate-200 shadow-soft flex flex-col relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Most Popular</div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl mb-6">🤖</div>
                <h3 className="text-lg font-bold font-heading text-slate-900 mb-1">AI / ML Core</h3>
                <div className="text-3xl font-black text-slate-900 mb-1">from ₹3,499</div>
                <div className="text-xs text-slate-500 mb-5">Price varies by complexity</div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-orange-500 font-bold">✓</span> Full core code</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-orange-500 font-bold">✓</span> Basic documentation</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-orange-500 font-bold">✓</span> GitHub ready</li>
                  <li className="flex items-start gap-2 text-sm text-slate-600"><span className="text-orange-500 font-bold">✓</span> Tested execution</li>
                </ul>
                <a href="#contact-form" className="w-full h-button rounded-button border-2 border-orange-500 text-orange-600 font-bold text-[14px] flex items-center justify-center">
                  Get a Quote
                </a>
              </div>

              {/* Service 3 */}
              <div className="bg-slate-900 p-6 rounded-card shadow-2xl flex flex-col relative overflow-hidden transform md:-translate-y-2 border border-slate-700">
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-primary blur-[40px] opacity-20 rounded-full"></div>
                <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide shadow-sm">Premium</div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl mb-6 border border-white/10">🎁</div>
                <h3 className="text-lg font-bold font-heading text-white mb-1">The Ultimate</h3>
                <div className="text-3xl font-black text-white mb-1">from ₹5,499</div>
                <div className="text-xs text-slate-400 mb-5">Complete end-to-end package</div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-primary-light font-bold">✓</span> Advanced AI/ML Code</li>
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-primary-light font-bold">✓</span> Complete Academic Report</li>
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-primary-light font-bold">✓</span> Priority Support Queue</li>
                  <li className="flex items-start gap-2 text-sm text-slate-300"><span className="text-primary-light font-bold">✓</span> Full Setup Assistance</li>
                </ul>
                <a href="#contact-form" className="w-full h-button rounded-button bg-primary text-white font-bold text-[14px] shadow-sm relative z-10 flex items-center justify-center">
                  Recommended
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
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-6">Why Choose Projexo</h2>
              <p className="text-lg text-slate-600 mb-10">We deliver peace of mind along with top-tier project code.</p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="text-2xl mt-1">⚡</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Fast Delivery</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Get your project in 5-7 days. Express and Urgent options available.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl mt-1">👨‍💼</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Expert Team</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">AI/ML specialists, 5+ years experience. All work reviewed by experts.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl mt-1">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Quality Guarantee</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">100% original code, from scratch. Plagiarism-free, quality-tested.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl mt-1">💰</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Affordable</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Best prices for expert help. Student-friendly pricing without hidden fees.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl mt-1">📞</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Dedicated Support</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">24/7 WhatsApp support. We help you until your final submission.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl mt-1">🔍</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">100% Transparent</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">No hidden costs, fixed pricing. See exactly what you're getting upfront.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white p-10 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[60px]"></div>
                <div className="relative z-10 grid grid-cols-2 gap-8">
                    <div>
                        <div className="text-5xl font-black mb-2">500+</div>
                        <div className="text-primary-light font-medium text-sm">Students Served</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2 flex items-baseline gap-1">4.9 <span className="text-2xl text-warning">★</span></div>
                        <div className="text-primary-light font-medium text-sm">Average Rating</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2">98%</div>
                        <div className="text-primary-light font-medium text-sm">On-Time Delivery</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2">₹0</div>
                        <div className="text-primary-light font-medium text-sm">If Not Satisfied</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2 flex items-center">24/7</div>
                        <div className="text-primary-light font-medium text-sm">Customer Support</div>
                    </div>
                    <div>
                        <div className="text-5xl font-black mb-2">7 Days</div>
                        <div className="text-primary-light font-medium text-sm">Post-Delivery Support</div>
                    </div>
                </div>
            </div>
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
                  college: "Tier-1 Tech Institute - 3rd Year",
                  quote: "Got 95/100 on my ML project thanks to Projexo. The code was clean and well-documented!",
                  type: "AI/ML Project"
                },
                {
                  name: "Priya S.",
                  college: "Leading Private University - 2nd Year",
                  quote: "Super fast delivery! I submitted 2 days before deadline. Highly recommend!",
                  type: "Research Paper"
                },
                {
                  name: "Arjun M.",
                  college: "Engineering College, Bangalore - 4th Year",
                  quote: "The experts explained everything. Not just code, but I learned too!",
                  type: "Project Report"
                }
              ].map((review, i) => (
                <div key={i} className="bg-[#fafafa] p-6 rounded-card border border-[#e0e0e0] flex flex-col">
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
        <section id="faq" className="py-24 px-4 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-slate-600">Got questions? We've got answers.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`border border-slate-200 rounded-lg bg-white overflow-hidden transition-all duration-200 ${openFaq === index ? 'shadow-md border-primary/30 ring-1 ring-primary/10' : 'hover:border-slate-300'}`}
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-50/50 transition-colors focus:outline-none"
                  >
                    <span className={`font-bold text-[15px] ${openFaq === index ? 'text-primary' : 'text-slate-800'}`}>
                      {faq.q}
                    </span>
                    <span className={`transform transition-transform duration-200 ${openFaq === index ? 'rotate-180 text-primary' : 'text-slate-400'}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </span>
                  </button>
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-slate-600 text-[14px] leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: ABOUT US */}
        <section id="about" className="py-24 px-4 bg-white">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] bg-slate-100 shadow-xl group">
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply group-hover:bg-primary/10 transition-colors z-10"></div>
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" alt="Projexo Team" className="object-cover w-full h-full grayscale-[20%]" />
            </div>
            
            <div>
              <h2 className="text-3xl font-black font-heading text-slate-900 mb-2">Who We Are</h2>
              <div className="w-12 h-1 bg-primary mb-8 rounded-full"></div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-3">Our Mission</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Projexo is on a mission to make quality AI/ML education accessible to every student in India. We believe great projects shouldn't be stressful. We handle the complexity. You focus on learning.
              </p>
              
              <h3 className="text-xl font-bold text-slate-800 mb-3">Our Story</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Started by AI/ML experts who realized students struggle with projects due to time, complexity, and lack of guidance. We built Projexo to bridge that gap - providing expert help at student prices.
              </p>
              
              <h3 className="text-xl font-bold text-slate-800 mb-4">Core Values</h3>
              <ul className="space-y-4">
                  <li className="flex items-start gap-3"><span className="text-xl">🎯</span> <div><strong className="text-slate-900">Quality First:</strong> <span className="text-slate-600 text-sm">Never compromise on work quality</span></div></li>
                  <li className="flex items-start gap-3"><span className="text-xl">💡</span> <div><strong className="text-slate-900">Learning Over Cheating:</strong> <span className="text-slate-600 text-sm">Help students learn, not just submit</span></div></li>
                  <li className="flex items-start gap-3"><span className="text-xl">💰</span> <div><strong className="text-slate-900">Affordable:</strong> <span className="text-slate-600 text-sm">Believe quality shouldn't be expensive</span></div></li>
              </ul>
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
                    <h4 className="font-bold text-lg mb-1 flex items-center gap-2 relative z-10"><span className="text-xl">📝</span> Quick Quote Form</h4>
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
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Name *</label>
                            <input type="text" placeholder="John Doe" className="w-full h-input px-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm" required />
                        </div>
                        <div>
                            <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Phone</label>
                            <input type="tel" placeholder="+91 98765 43210" className="w-full h-input px-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm" />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Email *</label>
                        <input type="email" placeholder="student@university.edu" className="w-full h-input px-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm" required />
                    </div>
                    
                    <div>
                        <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Subject</label>
                        <select className="w-full h-input px-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm text-slate-700 appearance-none">
                            <option>General Query</option>
                            <option>Project Help</option>
                            <option>Billing</option>
                        </select>
                    </div>
                    
                    <div>
                        <label className="block text-[12px] font-bold text-slate-700 mb-1 uppercase tracking-wide">Message *</label>
                        <textarea placeholder="Describe how we can help..." rows={4} className="w-full p-4 border border-slate-200 rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-slate-50 text-sm resize-none" required></textarea>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="privacy" className="rounded text-primary focus:ring-primary" required />
                        <label htmlFor="privacy" className="text-xs text-slate-500">I agree to the privacy policy</label>
                    </div>
                    
                    <button type="submit" className="w-full h-button bg-primary text-white font-bold rounded-button hover:bg-primary-dark transition-all shadow-md">
                        Send Message
                    </button>
                    
                    <p className="text-center text-[10px] text-slate-400 mt-4">We respect your privacy. Your details won't be shared.</p>
                </form>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
