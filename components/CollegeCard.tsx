import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, ArrowRight, GraduationCap } from "lucide-react";
import { useState } from "react";

const gradients = [
  "linear-gradient(135deg, #1a1a2e 0%, #e94560 100%)",
  "linear-gradient(135deg, #16213e 0%, #f38181 100%)",
  "linear-gradient(135deg, #0f3460 0%, #3a86ff 100%)",
  "linear-gradient(135deg, #2c3e50 0%, #e07c24 100%)",
  "linear-gradient(135deg, #1b1b3a 0%, #7c3aed 100%)",
  "linear-gradient(135deg, #0d1b2a 0%, #059669 100%)",
];

interface CollegeCardProps {
    college: {
        _id: string;
        name: string;
        slug: string;
        location?: { city?: string; state?: string };
        type?: string;
        ranking?: number;
        coverImage?: string;
        campus_image?: string;
        courseCount?: number;
        lowestFee?: number;
    };
}

export default function CollegeCard({ college }: CollegeCardProps) {
    const [imageError, setImageError] = useState(false);
    
    // Consistent gradient based on college name length to ensure the same college gets the same gradient
    const gradientIndex = college.name.length % gradients.length;
    const fallbackGradient = gradients[gradientIndex];

    return (
        <Link href={`/colleges/${college.slug}`} className="group uni-card animate-fade-in">
            <div className="relative h-48 overflow-hidden bg-gray-100 flex items-center justify-center">
                {!imageError && college.campus_image ? (
                  <Image
                      src={college.campus_image}
                      alt={college.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={() => setImageError(true)}
                  />
                ) : (
                  <div 
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 flex flex-col items-center justify-center text-white p-6 text-center"
                    style={{ background: fallbackGradient }}
                  >
                    <GraduationCap className="w-12 h-12 mb-3 opacity-80" />
                    <h3 className="font-bold text-lg opacity-90 line-clamp-2 drop-shadow-md" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {college.name}
                    </h3>
                  </div>
                )}
                
                {college.type && (
                    <span
                        className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded"
                        style={{
                            background: 'rgba(255,255,255,0.95)',
                            color: '#C0392B',
                            fontFamily: "'Source Sans 3', sans-serif",
                        }}
                    >
                        {college.type}
                    </span>
                )}
            </div>
            <div className="p-5">
                <h3
                    className="text-base font-bold mb-2 group-hover:text-[#C0392B] transition-colors line-clamp-2"
                    style={{ fontFamily: "'Playfair Display', serif", color: '#0A1628' }}
                >
                    {college.name}
                </h3>

                {college.location && (
                    <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{college.location.city}, {college.location.state}</span>
                    </div>
                )}

                <div className="flex items-center gap-3 text-xs text-gray-500 mb-4" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    {college.courseCount !== undefined && college.courseCount > 0 && (
                        <span className="badge badge-navy">{college.courseCount} Course{college.courseCount > 1 ? 's' : ''}</span>
                    )}
                    {college.lowestFee !== undefined && college.lowestFee > 0 && (
                        <span className="badge badge-accent">from ₹{(college.lowestFee / 100000).toFixed(1)}L/yr</span>
                    )}
                </div>

                <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid #F3F4F6' }}>
                    <span className="text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: '#C0392B' }}>
                        View Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4].map(s => (
                            <Star key={s} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                        <Star className="w-3 h-3 text-gray-300" />
                    </div>
                </div>
            </div>
        </Link>
    );
}
