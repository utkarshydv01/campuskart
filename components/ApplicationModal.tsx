'use client';

import { useState, useEffect } from 'react';
import { X, Loader2, Send, UploadCloud, FileText, CheckCircle } from 'lucide-react';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ApplicationModal({ isOpen, onClose }: ApplicationModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [colleges, setColleges] = useState<any[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    collegeId: '',
    course: '',
  });

  useEffect(() => {
    if (isOpen && colleges.length === 0) {
      fetch('/api/colleges?limit=150')
        .then(res => res.json())
        .then(data => {
            // Sort colleges alphabetically for the dropdown
            const sorted = (data.colleges || []).sort((a: any, b: any) => a.name.localeCompare(b.name));
            setColleges(sorted);
        })
        .catch(err => console.error("Failed to fetch colleges", err));
    }
  }, [isOpen, colleges.length]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
      } else {
        alert("Please upload a PDF document format only.");
        e.target.value = '';
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload your supporting documents.");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('collegeId', formData.collegeId);
      data.append('course', formData.course);
      data.append('document', file);

      const res = await fetch('/api/apply', {
        method: 'POST',
        body: data, // fetch automatically sets the multipart/form-data boundary
      });

      const result = await res.json();
      if (result.success) {
        setSuccess(true);
      } else {
        alert(result.error || "Submission failed");
      }
    } catch (error) {
      console.error('Submission failed:', error);
      alert("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setSuccess(false);
    setFormData({ name: '', email: '', phone: '', collegeId: '', course: '' });
    setFile(null);
    onClose();
  };

  const inputClass = "w-full px-4 py-3 bg-[#F8F9FA] border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4A853] focus:border-transparent transition-all outline-none font-sans text-gray-800";
  const labelClass = "block text-sm font-semibold mb-2 text-[#0A1628] font-sans";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1628]/80 p-4 animate-fade-in overflow-y-auto">
      <div 
        className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={resetAndClose}
          className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {success ? (
          <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
             <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
               <CheckCircle className="w-10 h-10 text-green-600" />
             </div>
             <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Application Submitted!</h2>
             <p className="text-gray-600 max-w-md mx-auto mb-8">
               Your application and documents have been successfully securely submitted to the admissions office. You will hear back from us within 48 hours.
             </p>
             <button onClick={resetAndClose} className="btn-primary py-3 px-8">
               Return to Homepage
             </button>
          </div>
        ) : (
          <div className="p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Submit Your <span className="italic" style={{ color: '#D4A853' }}>Application</span>
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                Fill out the form and upload your documents (Grade cards, IDs) as a single PDF.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="John Doe" />
                </div>
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} placeholder="john@example.com" />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Phone Number *</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className={labelClass}>Select College *</label>
                  <select required name="collegeId" value={formData.collegeId} onChange={handleChange} className={inputClass}>
                    <option value="">-- Choose Institution --</option>
                    {colleges.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Desired Course / Branch *</label>
                  <input required name="course" value={formData.course} onChange={handleChange} className={inputClass} placeholder="e.g. B.Tech Computer Science" />
                </div>
              </div>

              <div className="pt-2">
                <label className={labelClass}>Upload Documents (PDF Only) *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors relative cursor-pointer">
                    <input 
                        type="file" 
                        accept="application/pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        required
                    />
                    {file ? (
                        <div className="flex flex-col items-center">
                            <FileText className="w-10 h-10 text-[#C0392B] mb-3" />
                            <p className="font-semibold text-gray-800">{file.name}</p>
                            <p className="text-xs text-gray-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            <p className="text-xs text-[#D4A853] mt-2 font-semibold hover:underline">Click to change file</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <UploadCloud className="w-12 h-12 text-gray-400 mb-3" />
                            <p className="font-semibold text-gray-700">Click to upload or drag and drop</p>
                            <p className="text-xs text-gray-500 mt-1">Combine your ID and Marksheets into a single PDF (Max 5MB)</p>
                        </div>
                    )}
                </div>
              </div>

              <div className="pt-6">
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{ background: '#0A1628' }}
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Send className="w-5 h-5" /> Submit Application</>}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
