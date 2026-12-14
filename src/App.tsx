/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { CheckCircle2, ArrowRight, Monitor, Mail, Phone, Sparkles, Rocket, Palette } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState("");

  const packages = [
    {
      title: "Side Hustle Starter",
      price: "$300",
      description: "Perfect for side hustles and brand new businesses getting off the ground.",
      features: [
        "Beautiful, simple one-page design",
        "Mobile-friendly & responsive",
        "Contact form & social links",
        "Optional web hosting & domain"
      ],
      highlight: false,
      icon: <Palette className="w-8 h-8" />,
    },
    {
      title: "Small Business Growth",
      price: "$500 - $1,200",
      description: "A complete online presence for growing businesses that need a bit more.",
      features: [
        "Multi-page website (Home, About, etc.)",
        "SEO Optimized Pages",
        "Optional web hosting",
        "Optional custom domain"
      ],
      highlight: true,
      icon: <Rocket className="w-8 h-8" />,
    },
    {
      title: "Pro & E-Commerce",
      price: "$2,000+",
      description: "Advanced features and custom functionality for established companies.",
      features: [
        "Unlimited pages & complex layouts",
        "Advanced plugins & e-commerce",
        "Premium support & revisions",
        "Custom integrations"
      ],
      highlight: false,
      icon: <Monitor className="w-8 h-8" />,
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Reach Out",
      description: "Send me a quick email or text. Just tell me a bit about your business and what you need."
    },
    {
      step: "02",
      title: "Chat & Design",
      description: "I'll review your goals, help you pick the right package, and gather any logos or text you have."
    },
    {
      step: "03",
      title: "I Launch",
      description: "I build your site and launch it to the world. It really is that easy!"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 selection:bg-[#ccff00]/30 selection:text-[#ccff00] relative">
      {/* Navigation */}
      <nav className="w-full px-6 py-4 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative font-display font-black text-3xl tracking-tighter text-zinc-100 leading-none py-1">
              NADA
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[4px] sm:h-[6px] bg-[#ccff00] -rotate-3 rounded-sm shadow-[0_0_10px_rgba(204,255,0,0.3)] pointer-events-none"></div>
            </div>
            <span className="hidden sm:inline-block font-medium text-sm tracking-wide text-zinc-400 uppercase">
              Web Design
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hidden sm:block text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors">
              About
            </a>
            <a 
              href="#contact" 
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-900 rounded-full font-medium text-sm hover:bg-white transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-48 overflow-hidden z-10">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] -z-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at center, #ccff00 2px, transparent 2px)', 
               backgroundSize: '32px 32px',
               maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
               WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
             }} 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-[#ccff00]/10 blur-[100px] -z-10 rounded-full"
        ></motion.div>
        
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/20 text-[#ccff00] font-medium text-sm mb-4 shadow-[0_0_20px_rgba(204,255,0,0.1)]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Web Design Services</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-bold tracking-tight text-zinc-100 leading-[1.1]"
          >
            Beautiful websites. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-[#99cc00]">No stress. No jargon.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            I build simple, affordable websites for side hustles, new ventures, and small businesses. I handle the tech so you can focus on your business.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a href="#pricing" className="w-full sm:w-auto px-8 py-4 bg-[#ccff00] text-zinc-950 rounded-full font-bold text-lg hover:bg-[#e6ff00] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] flex items-center justify-center gap-2">
              View Packages
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-zinc-900/50 backdrop-blur-sm text-zinc-300 border border-zinc-800 rounded-full font-medium text-lg hover:bg-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-center gap-2 hover:scale-105">
              Contact Me
            </a>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-[#ccff00] px-6 relative z-10 overflow-hidden text-zinc-950">
        <div className="absolute inset-0 pointer-events-none opacity-[0.05] -z-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at center, #000 2px, transparent 2px)', 
               backgroundSize: '24px 24px',
             }} 
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-6">
              Getting a website <br/>
              <span className="inline-block mt-2 px-6 py-2 bg-zinc-950 text-[#ccff00] rounded-xl shadow-lg">
                shouldn't be hard.
              </span>
            </h2>
            <p className="text-xl text-zinc-800 font-medium max-w-2xl mx-auto mt-8">
              If you've never bought a website before, don't worry. My process is incredibly friendly, straightforward, and designed for beginners. Let's make it fun!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 md:gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-[4px] bg-zinc-950/10 z-0 rounded-full border-t-[3px] border-dashed border-zinc-950/20"></div>
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -4 }}
                className="relative z-10 flex flex-col items-center text-center group cursor-default"
              >
                <div className="w-20 h-20 mb-6 rounded-3xl bg-zinc-950 flex items-center justify-center text-[#ccff00] font-display font-black text-3xl shadow-xl transition-all duration-300">
                  {step.step}
                </div>
                <h3 className="text-2xl font-black font-display mb-3">{step.title}</h3>
                <p className="text-zinc-800 font-medium text-lg leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-900 px-6 relative z-10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.05] -z-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at center, #ccff00 2px, transparent 2px)', 
               backgroundSize: '32px 32px',
               maskImage: 'radial-gradient(ellipse at right, black 0%, transparent 70%)',
               WebkitMaskImage: 'radial-gradient(ellipse at right, black 0%, transparent 70%)'
             }} 
        />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 space-y-6"
            >
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-zinc-100 mb-8">
                No "We". <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-[#99cc00]">
                  Just Me.
                </span>
              </h2>
              
              <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
                <p>
                  I spent years watching traditional marketing agencies charge small businesses $6,000 a month just to hand their accounts over to an unpaid intern. Heck, I even worked at some of them.
                </p>
                <p>
                  From the outside, they look like they're doing grand things. But you quickly realize they only do grand things for themselves, just so you think they're impressive. Then they charge you for the most basic marketing imaginable, and it's still usually wrong.
                </p>
                <p className="font-medium text-zinc-300">
                  I created Nada because I got sick of consultants wasting time on endless strategy instead of just getting stuff done.
                </p>
                <p>
                  I'm always open for a 15-minute coffee chat with fellow business owners and my clients. I love people, I just don't love wasting their time or watching their marketing dollars get spent on meetings.
                </p>
                <p className="text-[#ccff00] font-bold">
                  If you want things done the right way, every single month, with your brand and your voice, you hire Nada. And Nada is me.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[4/5] border border-zinc-800 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                {/* 
                  Note to user: Please upload your profile image to the 'public' folder 
                  and name it 'profile.jpg', or replace the src below. 
                */}
                <img 
                  src="/profile.jpg" 
                  alt="Founder of Nada with a parrot" 
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  onError={(e) => {
                    // Fallback if image isn't uploaded yet
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center text-center">
                  <div className="inline-block bg-[#ccff00] text-zinc-950 px-6 py-3 rounded-2xl shadow-[6px_6px_0px_rgba(0,0,0,0.3)] transform -rotate-2">
                    <span className="font-display font-black text-xl block leading-tight">Steven Rockwood</span>
                    <span className="font-bold text-sm opacity-75 uppercase tracking-wide block mt-0.5">Founder of Nada</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section id="pricing" className="py-24 bg-zinc-950 px-6 relative z-10 overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-20 -z-10" 
             style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ccff00' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)'
             }} 
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-[#ccff00]/5 blur-[120px] -z-10 rounded-full"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 relative">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-zinc-100 tracking-tight mb-6">
              Simple, upfront <br/>
              <span className="inline-block mt-2 px-6 py-2 bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] rounded-xl shadow-lg">
                pricing.
              </span>
            </h2>
            <p className="text-xl text-zinc-400 font-medium max-w-2xl mx-auto mt-8">
              No hidden fees. Choose the package that fits where your business is right now.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch relative mt-8">
            {packages.map((pkg, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative flex flex-col rounded-[2rem] p-8 transition-all duration-300 ${
                  pkg.highlight 
                    ? 'bg-[#ccff00] text-zinc-950 border border-[#ccff00] shadow-[0_12px_40px_rgba(204,255,0,0.15)] z-10 transform lg:-translate-y-4 lg:scale-[1.02]' 
                    : 'bg-zinc-900 border border-zinc-800 shadow-xl hover:border-zinc-700 hover:bg-zinc-900/80'
                }`}
              >
                
                <div className="mb-6 flex justify-between items-start">
                   <div className={`p-4 rounded-2xl ${pkg.highlight ? 'bg-zinc-950 text-[#ccff00] shadow-md' : 'bg-zinc-950 text-[#ccff00] shadow-md'}`}>
                     {pkg.icon}
                   </div>
                   {pkg.highlight && (
                     <div className="px-4 py-1.5 bg-zinc-950 text-[#ccff00] text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
                       Most Popular
                     </div>
                   )}
                </div>

                <div className="mb-8">
                  <h3 className={`text-3xl font-black font-display mb-2 ${pkg.highlight ? 'text-zinc-950' : 'text-zinc-100'}`}>
                    {pkg.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-5xl font-display font-black tracking-tighter">{pkg.price}</span>
                  </div>
                  <p className={`text-lg font-medium ${pkg.highlight ? 'text-zinc-800' : 'text-zinc-400'}`}>
                    {pkg.description}
                  </p>
                </div>

                <div className="flex-grow space-y-4 mb-10">
                  {pkg.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-6 h-6 shrink-0 ${pkg.highlight ? 'text-zinc-950' : 'text-[#ccff00]'}`} />
                      <span className={`text-base font-bold ${pkg.highlight ? 'text-zinc-900' : 'text-zinc-200'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => {
                    setSelectedPackage(pkg.title);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-4 rounded-2xl font-black text-xl text-center transition-all shadow-md hover:shadow-lg active:translate-y-1 active:shadow-sm ${
                    pkg.highlight 
                      ? 'bg-zinc-950 text-[#ccff00] hover:bg-zinc-900' 
                      : 'bg-[#ccff00] text-zinc-950 hover:bg-[#b3e600]'
                  }`}
                >
                  Choose Package
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-900 px-6 relative z-10 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row gap-12 items-center"
        >
          
          {/* Left side text */}
          <div className="w-full md:w-1/2 text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-zinc-100 mb-6 leading-tight">
              Ready to <br/>
              <span className="inline-block px-4 py-1 bg-[#ccff00] text-zinc-950 rounded-xl shadow-lg mt-2">
                launch?
              </span>
            </h2>
            <p className="text-zinc-400 text-lg font-medium mb-8 max-w-sm">
              I'm friendly, fast, and excited to help. Send me a message and let's get your new website live.
            </p>
            
            <div className="hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-zinc-800 text-[#ccff00] rounded-full flex items-center justify-center shadow-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <a href="mailto:Steve@nadamarketingagency.com" className="text-zinc-100 font-bold hover:text-[#ccff00] transition-colors">Steve@nadamarketingagency.com</a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 text-[#ccff00] rounded-full flex items-center justify-center shadow-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <a href="tel:651-492-369" className="text-zinc-100 font-bold hover:text-[#ccff00] transition-colors">651-492-369</a>
              </div>
            </div>
          </div>
          
          {/* Right side form */}
          <div className="w-full md:w-1/2">
            <form className="space-y-5 bg-zinc-950 p-6 sm:p-8 rounded-[1.5rem] shadow-2xl border border-zinc-800" onSubmit={(e) => { e.preventDefault(); alert("Thanks for reaching out! I'll be in touch soon."); }}>
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-zinc-300 mb-1.5 uppercase tracking-wide">Name</label>
                  <input type="text" id="name" required className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 font-medium focus:outline-none focus:border-[#ccff00] transition-colors" placeholder="Jane Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-zinc-300 mb-1.5 uppercase tracking-wide">Email</label>
                  <input type="email" id="email" required className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 font-medium focus:outline-none focus:border-[#ccff00] transition-colors" placeholder="jane@example.com" />
                </div>
                <div>
                  <label htmlFor="package" className="block text-sm font-bold text-zinc-300 mb-1.5 uppercase tracking-wide">Interested In</label>
                  <div className="relative">
                    <select 
                      id="package" 
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 font-medium focus:outline-none focus:border-[#ccff00] transition-colors appearance-none"
                    >
                      <option value="">Select a package...</option>
                      <option value="Side Hustle Starter">Side Hustle Starter</option>
                      <option value="Small Business Growth">Small Business Growth</option>
                      <option value="Pro & E-Commerce">Pro & E-Commerce</option>
                      <option value="Custom / Unsure">Custom / Unsure</option>
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full py-4 bg-[#ccff00] text-zinc-950 rounded-xl font-black text-xl hover:bg-[#b3e600] transition-transform active:scale-95">
                    Send Message
                  </button>
                </div>
              </form>
              
              {/* Mobile Contact Info */}
              <div className="md:hidden mt-10 pt-8 border-t border-zinc-800 text-center">
                <p className="text-zinc-400 font-medium mb-4">Or prefer to reach out directly?</p>
                <div className="flex flex-col gap-4">
                  <a href="mailto:Steve@nadamarketingagency.com" className="w-full py-3 bg-zinc-800 text-zinc-100 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-700 transition-colors">
                    <Mail className="w-5 h-5" /> Email Me
                  </a>
                  <a href="tel:651-492-369" className="w-full py-3 bg-zinc-800 text-zinc-100 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-700 transition-colors">
                    <Phone className="w-5 h-5" /> Call or Text
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-zinc-950/80 backdrop-blur-md text-center px-6 border-t border-zinc-900 relative z-10">
        <p className="text-zinc-600 text-sm">
          &copy; {new Date().getFullYear()} Nada Marketing Agency. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
