"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export function CounselingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    course: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const message = `New Application!%0AName: ${formData.fullName}%0AEmail: ${formData.email}%0AMobile: ${formData.mobile}%0ACourse: ${formData.course}`;
      window.open(`https://wa.me/917091531258?text=${message}`, '_blank');

      setIsSuccess(true);
      setFormData({ fullName: "", email: "", mobile: "", course: "" });
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center border border-gray-100 animate-fade-in">
        <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6" style={{ background: '#F0FDF4' }}>
          <CheckCircle className="w-10 h-10" style={{ color: '#15803D' }} />
        </div>
        <h3 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}>
          Application Received
        </h3>
        <p className="text-gray-500 text-lg mb-8 leading-relaxed max-w-sm mx-auto">
          Thank you for reaching out. Our expert counselors will contact you shortly on your registered mobile number.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="btn-accent-outline px-8 py-3 w-full"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-200" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.03)' }}>
      <div className="mb-6">
        <p className="text-gray-600 text-[15px] leading-relaxed">
          Fill out the form to request expert counseling<br />
          and admission details from our team.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="fullName" className="block text-[15px] font-medium mb-1.5" style={{ color: '#0A1628' }}>
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all bg-white placeholder:text-gray-400"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-[15px] font-medium mb-1.5" style={{ color: '#0A1628' }}>
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all bg-white placeholder:text-gray-400"
          />
        </div>

        <div>
          <label htmlFor="mobile" className="block text-[15px] font-medium mb-1.5" style={{ color: '#0A1628' }}>
            Mobile Number
          </label>
          <div className="relative">
            <input
              id="mobile"
              type="tel"
              name="mobile"
              required
              pattern="[0-9]{10}"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all bg-white placeholder:text-gray-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor="course" className="block text-[15px] font-medium mb-1.5" style={{ color: '#0A1628' }}>
            Interested Course
          </label>
          <div className="relative">
            <select
              id="course"
              name="course"
              required
              value={formData.course}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B] transition-all appearance-none bg-white ${formData.course ? 'text-[#0A1628]' : 'text-gray-400'}`}
            >
              <option value="" disabled>Select a course</option>
              <option value="B.Tech" className="text-[#0A1628]">B.Tech</option>
              <option value="MBA" className="text-[#0A1628]">MBA</option>
              <option value="BBA" className="text-[#0A1628]">BBA</option>
              <option value="MBBS" className="text-[#0A1628]">MBBS</option>
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L7 7L13 1" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-lg text-white font-semibold flex justify-center items-center gap-2 mt-2 transition-all"
          style={{ background: '#C0392B' }}
        >
          {isSubmitting ? (
            <span className="opacity-80">Submitting...</span>
          ) : (
            <>
              Complete Application 
              <Send className="w-5 h-5 ml-1" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
