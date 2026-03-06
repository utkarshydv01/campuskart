'use client';

import { useState } from 'react';
import { X, Loader2, Send } from 'lucide-react';
import CollegeCard from './CollegeCard';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StudentProfileModal({ isOpen, onClose }: StudentProfileModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    jeeRank: '',
    percentage12th: '',
    preferredBranch: '',
    preferredState: '',
    budget: '',
    category: 'General',
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/student-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          jeeRank: formData.jeeRank ? parseInt(formData.jeeRank) : undefined,
          percentage12th: formData.percentage12th ? parseFloat(formData.percentage12th) : undefined
        }),
      });

      const data = await res.json();
      if (data.success) {
        setRecommendations(data.recommendations || []);
        setStep(2);
      }
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-[#F8F9FA] border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4A853] focus:border-transparent transition-all outline-none font-sans text-gray-800";
  const labelClass = "block text-sm font-semibold mb-2 text-[#0A1628] font-sans";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1628]/80 p-4 animate-fade-in overflow-y-auto">
      <div 
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {step === 1 ? (
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Tell Us About <span className="italic" style={{ color: '#D4A853' }}>You</span>
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                Share your academic details and preferences, and our AI will recommend the top 3 universities best suited for your profile.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="John Doe" />
                </div>
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} placeholder="john@example.com" />
                </div>
                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select name="category" value={formData.category} onChange={handleChange} className={inputClass}>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                </div>
              </div>

              <hr className="border-gray-100 my-8" />

              {/* Academic & Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>JEE Main Rank (Optional)</label>
                  <input type="number" name="jeeRank" value={formData.jeeRank} onChange={handleChange} className={inputClass} placeholder="e.g. 45000" />
                </div>
                <div>
                  <label className={labelClass}>12th Percentage *</label>
                  <input required type="number" step="0.1" name="percentage12th" value={formData.percentage12th} onChange={handleChange} className={inputClass} placeholder="e.g. 85.5" min="0" max="100" />
                </div>
                <div>
                  <label className={labelClass}>Preferred Branch</label>
                  <select name="preferredBranch" value={formData.preferredBranch} onChange={handleChange} className={inputClass}>
                    <option value="">Any Branch</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Mechanical">Mechanical Engineering</option>
                    <option value="Civil">Civil Engineering</option>
                    <option value="Electrical">Electrical Engineering</option>
                    <option value="Electronics">Electronics</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Preferred State</label>
                  <select name="preferredState" value={formData.preferredState} onChange={handleChange} className={inputClass}>
                    <option value="">Any State</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Gujarat">Gujarat</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Budget (Per Year)</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} className={inputClass}>
                    <option value="">No strict budget</option>
                    <option value="< 2 Lakhs">Below 2 Lakhs</option>
                    <option value="2-5 Lakhs">2 Lakhs - 5 Lakhs</option>
                    <option value="5-10 Lakhs">5 Lakhs - 10 Lakhs</option>
                    <option value="> 10 Lakhs">Above 10 Lakhs</option>
                  </select>
                </div>
              </div>

              <div className="pt-6">
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{ background: '#C0392B' }}
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Send className="w-5 h-5" /> Find My Match</>}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-8 md:p-12 bg-gray-50 min-h-full">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Your Custom Matches
              </h2>
              <p className="text-gray-600">
                Based on your profile, our algorithm has hand-picked these top institutions for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {recommendations.map(college => (
                 <CollegeCard key={college._id} college={college} />
               ))}
               {recommendations.length === 0 && (
                 <p className="col-span-full text-center text-gray-500 py-8">Sorry, no specific matches found right now. Try expanding your preferences.</p>
               )}
            </div>

            <div className="mt-12 text-center">
              <button 
                onClick={onClose}
                className="px-8 py-3 rounded-lg border-2 border-[#0A1628] text-[#0A1628] font-bold hover:bg-[#0A1628] hover:text-white transition-colors"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Close & Continue Exploring
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
