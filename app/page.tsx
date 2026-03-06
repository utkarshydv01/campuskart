import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, ChevronDown, GraduationCap, BookOpen, Users, Globe, Trophy, Building2, Stethoscope, Briefcase, Scale, Code, Star, MapPin, ExternalLink, MessageSquare, Plus } from "lucide-react";
import collegesData from "@/data/colleges.json";
import { HeroSearch } from "@/components/HeroSearch";
import CollegeLogo from "@/components/CollegeLogo";
import CollegeCardBanner from "@/components/CollegeCardBanner";
import { CounselingForm } from "@/components/CounselingForm";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { JeePredictorPopup } from "@/components/JeePredictorPopup";

interface CollegeEntry {
  Name: string;
  Location: string;
  Course: string;
  Fees: string;
  Duration: string;
  URL: string;
  Mode_of_Examination: string;
  Cutoff_Criteria: string;
  Last_Date_to_Apply: string;
  Average_Package?: string;
  logo_url?: string;
  campus_image?: string;
  nirf_rank?: number | string;
}

function getFeaturedColleges(): CollegeEntry[] {
  return (collegesData as CollegeEntry[]).slice(0, 6);
}

export default function Home() {
  const colleges = getFeaturedColleges();

  const stats = [
    { value: "500+", label: "Institutions", icon: Building2 },
    { value: "10,000+", label: "Students Guided", icon: Users },
    { value: "98%", label: "Admission Rate", icon: Trophy },
    { value: "4.9", label: "Average Rating", icon: Star },
  ];

  const programs = [
    { name: "Engineering", icon: Code, count: "120+ Colleges", color: "#C0392B" },
    { name: "Medical", icon: Stethoscope, count: "85+ Colleges", color: "#2C3E50" },
    { name: "Business", icon: Briefcase, count: "95+ Colleges", color: "#D4A853" },
    { name: "Law", icon: Scale, count: "60+ Colleges", color: "#8E44AD" },
    { name: "Arts & Science", icon: BookOpen, count: "150+ Colleges", color: "#27AE60" },
    { name: "Global Programs", icon: Globe, count: "40+ Colleges", color: "#2980B9" },
  ];

  return (
    <>
      {/* ========================
          CINEMATIC HERO SECTION
      ======================== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/campus-hero.png"
            alt="University campus"
            fill
            className="object-cover animate-hero-zoom"
            priority
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, rgba(10,22,40,0.7) 0%, rgba(10,22,40,0.5) 40%, rgba(10,22,40,0.8) 100%)',
          }} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text & Search */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-6 animate-fade-in opacity-0" style={{ color: '#D4A853', fontFamily: "'Source Sans 3', sans-serif" }}>
                India's Premier College Discovery Platform
              </p>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 animate-fade-in opacity-0 delay-100 tracking-tight" style={{ fontFamily: "'Playfair Display', serif", lineHeight: '1.05' }}>
                Shaping Tomorrow's{" "}
                <span className="italic" style={{ color: '#D4A853' }}>Leaders</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto lg:mx-0 animate-fade-in opacity-0 delay-200 leading-relaxed" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Discover and compare India's finest institutions. Find the perfect college
                that aligns with your ambitions, scores, and career aspirations.
              </p>

              {/* AI-Powered Search Bar */}
              <div className="mb-4">
                <HeroSearch />
              </div>

              {/* JEE Predictor Popup */}
              <div className="mb-8">
                <JeePredictorPopup />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in opacity-0 delay-400">
                <Link href="/colleges" className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
                  Explore Programs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/compare" className="btn-white flex items-center gap-2 text-base px-8 py-3.5">
                  Compare Colleges
                </Link>
              </div>
            </div>

            {/* Right Column: Counseling Form */}
            <div className="lg:col-span-5 animate-fade-in opacity-0 delay-300 hidden lg:block">
               <CounselingForm />
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-scroll-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </section>

      {/* ========================
          STATS BAR
      ======================== */}
      <section style={{ background: '#0A1628' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center animate-fade-in opacity-0" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: 'rgba(212,168,83,0.1)', border: '1px solid rgba(212,168,83,0.25)' }}>
                  <stat.icon className="w-5 h-5" style={{ color: '#D4A853' }} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {stat.value}
                </div>
                <div className="text-sm text-white/50 font-medium tracking-wide uppercase" style={{ fontFamily: "'Source Sans 3', sans-serif", letterSpacing: '0.1em' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================
          JEE COLLEGE PREDICTOR CTA
      ======================== */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, #0A1628 0%, #1a2744 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                style={{ background: "rgba(212,168,83,0.15)", color: "#D4A853", border: "1px solid rgba(212,168,83,0.25)" }}>
                <Star className="w-3 h-3" /> AI-Powered Tool
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                JEE College Predictor <span className="italic" style={{ color: "#D4A853" }}>2025</span>
              </h2>
              <p className="text-white/60 max-w-xl">
                Enter your JEE rank and instantly discover which IITs, NITs, and IIITs you can get into. Based on real JoSAA counselling data.
              </p>
            </div>
            <Link
              href="/college-predictor"
              className="shrink-0 px-8 py-4 rounded-lg font-bold text-base flex items-center gap-2 transition-all hover:scale-105 hover:shadow-xl"
              style={{ background: "#C0392B", color: "white" }}
            >
              <GraduationCap className="w-5 h-5" /> Predict My Colleges <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================
          PROGRAMS / STREAMS
      ======================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Academic Programs</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Explore Every Field
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              From engineering to arts, find specialized colleges for every passion and career path.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {programs.map((prog, i) => (
              <Link
                key={prog.name}
                href={`/colleges?category=${prog.name}`}
                className="group uni-card p-8 text-center animate-fade-in opacity-0"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110" style={{ background: `${prog.color}10`, border: `1px solid ${prog.color}25` }}>
                  <prog.icon className="w-6 h-6" style={{ color: prog.color }} />
                </div>
                <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
                  {prog.name}
                </h3>
                <p className="text-sm text-gray-500">{prog.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================
          WHY CHOOSE US
      ======================== */}
      <section className="py-24" style={{ background: '#F8F9FA' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-3">Why Choose Us</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Your Gateway to <span className="italic" style={{ color: '#C0392B' }}>Excellence</span>
              </h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                We provide comprehensive, data-driven insights to help you make the most informed decision about your higher education journey.
              </p>

              <div className="space-y-6">
                {[
                  { title: "Comprehensive Data", desc: "Detailed information on 500+ institutions including fees, placements, and faculty." },
                  { title: "Expert Guidance", desc: "Personalized recommendations based on your academic profile and career goals." },
                  { title: "Real Reviews", desc: "Authentic student reviews and ratings to help you make informed choices." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: 'rgba(192,57,43,0.08)' }}>
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#C0392B' }} />
                    </div>
                    <div>
                      <h4 className="font-bold text-base mb-1" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <Image src="/campus-hero.png" alt="Campus life" width={600} height={400} className="w-full h-80 object-cover" />
              </div>
              {/* Accent detail */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-lg" style={{ background: '#C0392B', opacity: 0.1 }} />
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-lg" style={{ background: '#D4A853', opacity: 0.15 }} />
            </div>
          </div>
        </div>
      </section>

      {/* ========================
          FEATURED COLLEGES
      ======================== */}
      {colleges.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
              <div>
                <p className="section-label mb-3">Featured Institutions</p>
                <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Top Picks
                </h2>
              </div>
              <Link href="/colleges" className="btn-accent-outline flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {colleges.map((college, i) => (
                <a key={i} href={college.URL} target="_blank" rel="noopener noreferrer" className="group uni-card animate-fade-in opacity-0" style={{ animationDelay: `${i * 80}ms` }}>
                  <CollegeCardBanner
                    campusImage={college.campus_image}
                    logoUrl={college.logo_url}
                    name={college.Name}
                    location={college.Location}
                    index={i}
                    courseBadge={college.Course.replace('B.Tech ', '')}
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold group-hover:text-[#C0392B] transition-colors line-clamp-2 mb-2" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
                      {college.Name}
                    </h3>
                    <div className="flex items-center flex-wrap gap-2 text-sm text-gray-500 mb-4">
                      <span className="badge badge-navy">₹{college.Fees}</span>
                      <span className="badge badge-accent">{college.Duration}</span>
                      {college.Average_Package && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ background: '#F0FDF4', color: '#15803D' }}>
                          📦 {college.Average_Package}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid #F3F4F6' }}>
                      <span className="text-sm font-semibold flex items-center gap-1" style={{ color: '#C0392B' }}>
                        Visit Website <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* ========================
          HOW IT WORKS
      ======================== */}
      <HowItWorksSection />

      {/* ========================
          POPULAR CITIES
      ======================== */}
      <section className="py-24" style={{ background: '#F8F9FA' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Browse by Location</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Top College <span className="italic" style={{ color: '#D4A853' }}>Cities</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Explore institutions in India's leading education hubs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { city: "Bangalore", count: "12 colleges", bg: "#2c3e50" },
              { city: "Chennai", count: "6 colleges", bg: "#1b1b3a" },
              { city: "Pune", count: "6 colleges", bg: "#16213e" },
              { city: "Hyderabad", count: "4 colleges", bg: "#0d1b2a" },
              { city: "Jaipur", count: "4 colleges", bg: "#0f3460" },
              { city: "Mumbai", count: "2 colleges", bg: "#1a1a2e" },
            ].map((item, i) => (
              <Link
                key={i}
                href={`/colleges?city=${item.city}`}
                className="group relative rounded-xl overflow-hidden cursor-pointer"
                style={{ minHeight: '140px' }}
              >
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" style={{ background: `linear-gradient(145deg, ${item.bg} 0%, #C0392B 160%)` }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
                  <MapPin className="w-5 h-5 mb-2 transition-transform group-hover:scale-110" style={{ color: '#D4A853' }} />
                  <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.city}</h3>
                  <p className="text-white/60 text-xs">{item.count}</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: '#D4A853' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================
          TESTIMONIALS
      ======================== */}
      <section className="py-24" style={{ background: '#0A1628' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: '#D4A853', fontFamily: "'Source Sans 3', sans-serif" }}>
              Student Stories
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              What Our Students Say
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Thousands of students have found their perfect college through our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Priya Sharma",
                college: "IIT Bombay — B.Tech CSE",
                review: "This platform made my college search so much easier. The comparison tool helped me weigh all my options and I got into my dream college!",
                rating: 5,
                avatar: "PS",
              },
              {
                name: "Rahul Verma",
                college: "AIIMS Delhi — MBBS",
                review: "The cutoff criteria and fee details were incredibly accurate. Saved me weeks of research. Highly recommend to every medical aspirant.",
                rating: 5,
                avatar: "RV",
              },
              {
                name: "Ananya Iyer",
                college: "IIM Ahmedabad — MBA",
                review: "I was confused between 5 colleges. The side-by-side comparison and placement data gave me the clarity I needed. Worth every second.",
                rating: 5,
                avatar: "AI",
              },
            ].map((t, i) => (
              <div key={i} className="rounded-xl p-6 flex flex-col gap-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" style={{ color: '#D4A853' }} />
                  ))}
                </div>
                <MessageSquare className="w-7 h-7" style={{ color: 'rgba(212,168,83,0.3)' }} />
                <p className="text-white/70 text-sm leading-relaxed flex-1">“{t.review}”</p>
                <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: 'rgba(212,168,83,0.15)', color: '#D4A853' }}>{t.avatar}</div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================
          FAQ SECTION
      ======================== */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Got Questions?</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Frequently Asked <span className="italic" style={{ color: '#C0392B' }}>Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "Is this platform free to use?",
                a: "Yes! Browsing colleges, comparing institutions, and accessing detailed information is completely free for all students.",
              },
              {
                q: "How accurate is the fees and placement data?",
                a: "We source data directly from official college websites, NIRF rankings, and verified student reports. Data is updated regularly to ensure accuracy.",
              },
              {
                q: "Can I apply to colleges directly through this platform?",
                a: "We provide direct links to official college application portals and guide you through the application process step-by-step.",
              },
              {
                q: "How does the college comparison tool work?",
                a: "Select up to 3 colleges and click 'Compare'. You'll see a side-by-side breakdown of fees, courses, placements, rankings, and more.",
              },
              {
                q: "Are there colleges for all streams — not just engineering?",
                a: "Absolutely. We cover Engineering, Medical, Business, Law, Arts & Science, and many more streams across 500+ institutions pan-India.",
              },
            ].map((item, i) => (
              <details key={i} className="group rounded-xl overflow-hidden" style={{ border: '1px solid #E5E7EB' }}>
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer select-none font-semibold text-sm list-none" style={{ color: '#0A1628', fontFamily: "'Source Sans 3', sans-serif" }}>
                  {item.q}
                  <span className="ml-4 shrink-0 transition-transform duration-200 group-open:rotate-45">
                    <Plus className="w-4 h-4" style={{ color: '#C0392B' }} />
                  </span>
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed" style={{ borderTop: '1px solid #F3F4F6' }}>
                  <div className="pt-3">{item.a}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========================
          CTA BANNER
      ======================== */}
      <section style={{ background: '#0A1628' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Begin Your Journey <span className="italic" style={{ color: '#D4A853' }}>Today</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
            Join thousands of students who have found their perfect academic home through our platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/colleges" className="btn-primary flex items-center gap-2 text-base px-10 py-4">
              <Search className="w-4 h-4" /> Search Colleges
            </Link>
            <Link href="/compare" className="btn-white flex items-center gap-2 text-base px-10 py-4">
              Compare Institutions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
