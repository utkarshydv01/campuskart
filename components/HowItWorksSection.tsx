'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ClipboardList, SlidersHorizontal, Send, ArrowRight } from 'lucide-react';
import { StudentProfileModal } from './StudentProfileModal';
import { ApplicationModal } from './ApplicationModal';

export function HowItWorksSection() {
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);

  const handleStepClick = (stepIndex: number) => {
    if (stepIndex === 0) {
      setIsProfileOpen(true);
    } else if (stepIndex === 1) {
      router.push('/compare');
    } else if (stepIndex === 2) {
      setIsApplicationOpen(true);
    }
  };

  return (
    <>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Simple Process</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              How It Works
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Finding your dream college is easier than you think. Follow these three simple steps to get started.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mt-12">
            {/* Connector line (desktop only) */}
            <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-0.5 z-0" style={{ background: 'linear-gradient(to right, rgba(212,168,83,0.3), rgba(192,57,43,0.3))' }} />

            {[
              {
                step: "01",
                icon: ClipboardList,
                title: "Tell Us About You",
                desc: "Share your academic scores, preferred streams, budget, and location preferences so we can personalise your results.",
                color: "#D4A853",
              },
              {
                step: "02",
                icon: SlidersHorizontal,
                title: "Compare & Shortlist",
                desc: "Use our powerful filters and side-by-side comparison tool to evaluate colleges on fees, placements, rankings, and more.",
                color: "#C0392B",
              },
              {
                step: "03",
                icon: Send,
                title: "Apply with Confidence",
                desc: "Get step-by-step guidance on application deadlines, entrance exams, and documents — and submit your applications seamlessly.",
                color: "#2C3E50",
              },
            ].map((item, i) => (
              <button 
                key={i}
                onClick={() => handleStepClick(i)}
                className="relative z-10 flex flex-col items-center text-center group p-8 rounded-2xl bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-gray-100 cursor-pointer w-full"
              >
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6 shadow-md bg-white transition-transform group-hover:scale-110 duration-300" style={{ border: `2px solid ${item.color}30` }}>
                  <item.icon className="w-10 h-10" style={{ color: item.color }} />
                </div>
                <span className="text-5xl font-black mb-3 select-none transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif", color: `${item.color}18` }}>{item.step}</span>
                <h3 className="text-xl font-bold mb-3 transition-colors duration-300 group-hover:text-[#C0392B]" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{item.desc}</p>
                
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0" style={{ color: item.color }}>
                  Get Started <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <StudentProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <ApplicationModal isOpen={isApplicationOpen} onClose={() => setIsApplicationOpen(false)} />
    </>
  );
}
