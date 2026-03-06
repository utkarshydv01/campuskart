import mongoose from "mongoose";
import fs from "fs";
import path from "path";

const MONGODB_URI = "mongodb://localhost:27017/college";

const JosaaCutoffSchema = new mongoose.Schema({
    college_name: { type: String, required: true },
    short_name: { type: String, required: true },
    branch: { type: String, required: true },
    category: { type: String, required: true },
    opening_rank: { type: Number, required: true },
    closing_rank: { type: Number, required: true },
    year: { type: Number, default: 2024 },
    round: { type: Number, default: 6 },
    state: { type: String, required: true },
    nirf_rank: { type: Number },
    average_package: { type: String },
    fees: { type: String },
    placement_percentage: { type: Number },
    createdAt: { type: Date, default: Date.now },
});

JosaaCutoffSchema.index({ category: 1, branch: 1, closing_rank: 1 });
JosaaCutoffSchema.index({ closing_rank: 1 });
JosaaCutoffSchema.index({ state: 1 });

const JosaaCutoff = mongoose.models.JosaaCutoff || mongoose.model("JosaaCutoff", JosaaCutoffSchema);

// --- College definitions with realistic data ---
const colleges = [
  { name: "IIT Bombay", short: "IITB", state: "Maharashtra", nirf: 3, pkg: "20 LPA", fees: "2.2 L/yr", placement: 95 },
  { name: "IIT Delhi", short: "IITD", state: "Delhi", nirf: 2, pkg: "18.5 LPA", fees: "2.2 L/yr", placement: 94 },
  { name: "IIT Madras", short: "IITM", state: "Tamil Nadu", nirf: 1, pkg: "18 LPA", fees: "2.2 L/yr", placement: 93 },
  { name: "IIT Kanpur", short: "IITK", state: "Uttar Pradesh", nirf: 4, pkg: "17 LPA", fees: "2.2 L/yr", placement: 92 },
  { name: "IIT Kharagpur", short: "IITKGP", state: "West Bengal", nirf: 5, pkg: "16.5 LPA", fees: "2.2 L/yr", placement: 91 },
  { name: "IIT Roorkee", short: "IITR", state: "Uttarakhand", nirf: 6, pkg: "15 LPA", fees: "2.2 L/yr", placement: 90 },
  { name: "IIT Guwahati", short: "IITG", state: "Assam", nirf: 7, pkg: "14.5 LPA", fees: "2.2 L/yr", placement: 89 },
  { name: "IIT Hyderabad", short: "IITH", state: "Telangana", nirf: 8, pkg: "14 LPA", fees: "2.2 L/yr", placement: 88 },
  { name: "IIT BHU Varanasi", short: "IITBHU", state: "Uttar Pradesh", nirf: 10, pkg: "13.5 LPA", fees: "2.2 L/yr", placement: 87 },
  { name: "IIT Indore", short: "IITI", state: "Madhya Pradesh", nirf: 11, pkg: "13 LPA", fees: "2.2 L/yr", placement: 85 },
  { name: "IIT Dhanbad (ISM)", short: "IITISM", state: "Jharkhand", nirf: 14, pkg: "12 LPA", fees: "2.2 L/yr", placement: 84 },
  { name: "IIT Tirupati", short: "IITTP", state: "Andhra Pradesh", nirf: 25, pkg: "11 LPA", fees: "2.2 L/yr", placement: 80 },
  { name: "IIT Patna", short: "IITP", state: "Bihar", nirf: 24, pkg: "11 LPA", fees: "2.2 L/yr", placement: 80 },
  { name: "IIT Mandi", short: "IITMandi", state: "Himachal Pradesh", nirf: 28, pkg: "10.5 LPA", fees: "2.2 L/yr", placement: 78 },
  { name: "IIT Ropar", short: "IITRopar", state: "Punjab", nirf: 30, pkg: "10 LPA", fees: "2.2 L/yr", placement: 77 },
  { name: "IIT Jodhpur", short: "IITJ", state: "Rajasthan", nirf: 32, pkg: "10 LPA", fees: "2.2 L/yr", placement: 76 },
  { name: "IIT Gandhinagar", short: "IITGN", state: "Gujarat", nirf: 20, pkg: "12 LPA", fees: "2.2 L/yr", placement: 82 },
  { name: "IIT Bhubaneswar", short: "IITBBS", state: "Odisha", nirf: 27, pkg: "10.5 LPA", fees: "2.2 L/yr", placement: 79 },
  { name: "NIT Trichy", short: "NITT", state: "Tamil Nadu", nirf: 9, pkg: "12 LPA", fees: "1.5 L/yr", placement: 90 },
  { name: "NIT Surathkal", short: "NITK", state: "Karnataka", nirf: 12, pkg: "11 LPA", fees: "1.5 L/yr", placement: 88 },
  { name: "NIT Warangal", short: "NITW", state: "Telangana", nirf: 13, pkg: "10.5 LPA", fees: "1.5 L/yr", placement: 87 },
  { name: "NIT Calicut", short: "NITC", state: "Kerala", nirf: 15, pkg: "10 LPA", fees: "1.5 L/yr", placement: 86 },
  { name: "NIT Rourkela", short: "NITR", state: "Odisha", nirf: 16, pkg: "9.5 LPA", fees: "1.5 L/yr", placement: 85 },
  { name: "NIT Nagpur (VNIT)", short: "VNIT", state: "Maharashtra", nirf: 18, pkg: "9 LPA", fees: "1.5 L/yr", placement: 84 },
  { name: "NIT Allahabad (MNNIT)", short: "MNNIT", state: "Uttar Pradesh", nirf: 22, pkg: "8.5 LPA", fees: "1.5 L/yr", placement: 82 },
  { name: "NIT Jaipur (MNIT)", short: "MNIT", state: "Rajasthan", nirf: 21, pkg: "8.5 LPA", fees: "1.5 L/yr", placement: 83 },
  { name: "NIT Bhopal (MANIT)", short: "MANIT", state: "Madhya Pradesh", nirf: 29, pkg: "8 LPA", fees: "1.5 L/yr", placement: 79 },
  { name: "NIT Kurukshetra", short: "NITKKR", state: "Haryana", nirf: 35, pkg: "7.5 LPA", fees: "1.5 L/yr", placement: 78 },
  { name: "NIT Durgapur", short: "NITDGP", state: "West Bengal", nirf: 33, pkg: "7 LPA", fees: "1.4 L/yr", placement: 77 },
  { name: "NIT Silchar", short: "NITS", state: "Assam", nirf: 45, pkg: "6 LPA", fees: "1.3 L/yr", placement: 72 },
  { name: "NIT Agartala", short: "NITA", state: "Tripura", nirf: 60, pkg: "5 LPA", fees: "1.1 L/yr", placement: 65 },
  { name: "NIT Hamirpur", short: "NITH", state: "Himachal Pradesh", nirf: 50, pkg: "6.5 LPA", fees: "1.3 L/yr", placement: 74 },
  { name: "NIT Srinagar", short: "NITSRI", state: "Jammu & Kashmir", nirf: 70, pkg: "5 LPA", fees: "1.1 L/yr", placement: 60 },
  { name: "IIIT Hyderabad", short: "IIITH", state: "Telangana", nirf: 17, pkg: "15 LPA", fees: "2.5 L/yr", placement: 92 },
  { name: "IIIT Allahabad", short: "IIITA", state: "Uttar Pradesh", nirf: 26, pkg: "10 LPA", fees: "1.8 L/yr", placement: 82 },
  { name: "IIIT Delhi", short: "IIITD", state: "Delhi", nirf: 19, pkg: "14 LPA", fees: "3.0 L/yr", placement: 90 },
  { name: "IIIT Bangalore", short: "IIITB", state: "Karnataka", nirf: 23, pkg: "13 LPA", fees: "3.5 L/yr", placement: 88 },
  { name: "IIIT Lucknow", short: "IIITL", state: "Uttar Pradesh", nirf: 55, pkg: "7 LPA", fees: "1.5 L/yr", placement: 72 },
  { name: "IIIT Gwalior", short: "IIITM", state: "Madhya Pradesh", nirf: 40, pkg: "8 LPA", fees: "1.8 L/yr", placement: 78 },
  { name: "IIIT Jabalpur", short: "IIITDMJ", state: "Madhya Pradesh", nirf: 52, pkg: "6.5 LPA", fees: "1.4 L/yr", placement: 70 },
];

const branches = [
  "Computer Science and Engineering",
  "Electronics and Communication Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Mathematics and Computing",
  "Artificial Intelligence and Data Science",
];

const categories = ["General", "OBC", "SC", "ST", "EWS"];

// Realistic base closing ranks for General CSE (Round 6)
// IIT Bombay CSE ~100, lower NITs ~50,000
function generateCutoffs() {
  const cutoffs = [];

  // Assign realistic base closing ranks for General CSE per college
  const baseCloseCSE = {
    "IIT Bombay": 100, "IIT Delhi": 150, "IIT Madras": 200, "IIT Kanpur": 350,
    "IIT Kharagpur": 500, "IIT Roorkee": 1200, "IIT Guwahati": 1800, "IIT Hyderabad": 2200,
    "IIT BHU Varanasi": 2800, "IIT Indore": 4500, "IIT Dhanbad (ISM)": 5500,
    "IIT Gandhinagar": 3500, "IIT Tirupati": 6500, "IIT Patna": 6000, "IIT Mandi": 7000,
    "IIT Ropar": 7500, "IIT Jodhpur": 7200, "IIT Bhubaneswar": 7800,
    "NIT Trichy": 5000, "NIT Surathkal": 6000, "NIT Warangal": 7000,
    "NIT Calicut": 9000, "NIT Rourkela": 10000, "NIT Nagpur (VNIT)": 12000,
    "NIT Allahabad (MNNIT)": 14000, "NIT Jaipur (MNIT)": 13000,
    "NIT Bhopal (MANIT)": 18000, "NIT Kurukshetra": 20000, "NIT Durgapur": 22000,
    "NIT Silchar": 30000, "NIT Agartala": 45000, "NIT Hamirpur": 28000, "NIT Srinagar": 50000,
    "IIIT Hyderabad": 3000, "IIIT Allahabad": 8000, "IIIT Delhi": 4000,
    "IIIT Bangalore": 5500, "IIIT Lucknow": 25000, "IIIT Gwalior": 15000, "IIIT Jabalpur": 35000,
  };

  for (const college of colleges) {
    const branchCount = college.short.startsWith("IIT") ? branches.length : 
                        college.short.startsWith("IIIT") ? 4 : 6;
    const selectedBranches = branches.slice(0, branchCount);

    const cseBase = baseCloseCSE[college.name] || 20000;

    for (let bIdx = 0; bIdx < selectedBranches.length; bIdx++) {
      const branch = selectedBranches[bIdx];

      // Branch multiplier: CSE=1, ECE=1.3, EE=1.6, Mech=2.0, Civil=2.5, Chem=2.8, M&C=0.95, AI=0.85
      const branchMultiplier = [1, 1.3, 1.6, 2.0, 2.5, 2.8, 0.95, 0.85][bIdx];

      for (const category of categories) {
        // Category multipliers (SC/ST get higher rank numbers = easier cutoffs)
        let catMultiplier;
        switch (category) {
          case "General": catMultiplier = 1; break;
          case "EWS": catMultiplier = 1.5; break;
          case "OBC": catMultiplier = 2.5; break;
          case "SC": catMultiplier = 6; break;
          case "ST": catMultiplier = 10; break;
          default: catMultiplier = 1;
        }

        // Calculate closing rank with some randomness
        const closeRank = Math.round(cseBase * branchMultiplier * catMultiplier * (0.85 + Math.random() * 0.3));
        const openRank = Math.round(closeRank * (0.3 + Math.random() * 0.4));

        cutoffs.push({
          college_name: college.name,
          short_name: college.short,
          branch: branch,
          category: category,
          opening_rank: Math.max(1, openRank),
          closing_rank: Math.max(openRank + 5, closeRank),
          year: 2024,
          round: 6,
          state: college.state,
          nirf_rank: college.nirf,
          average_package: college.pkg,
          fees: college.fees,
          placement_percentage: college.placement,
        });
      }
    }
  }

  return cutoffs;
}

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB for JoSAA cutoff seeding...");

  // Clear existing data
  await JosaaCutoff.deleteMany({});
  console.log("Cleared existing JoSAA cutoffs...");

  const cutoffs = generateCutoffs();
  
  // Also save to JSON file for reference
  const dataPath = path.resolve('./data/josaa_cutoffs.json');
  fs.writeFileSync(dataPath, JSON.stringify(cutoffs, null, 2));
  console.log(`Generated ${cutoffs.length} cutoff entries → saved to ${dataPath}`);

  // Insert into MongoDB
  await JosaaCutoff.insertMany(cutoffs, { ordered: false });
  console.log(`Seeded ${cutoffs.length} cutoff entries into MongoDB.`);

  // Verify indexes
  await JosaaCutoff.collection.createIndex({ category: 1, branch: 1, closing_rank: 1 });
  await JosaaCutoff.collection.createIndex({ closing_rank: 1 });
  await JosaaCutoff.collection.createIndex({ state: 1 });
  console.log("Indexes created.");

  process.exit(0);
}

seed().catch(console.error);
