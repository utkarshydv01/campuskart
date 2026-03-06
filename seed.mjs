import mongoose from "mongoose";
import fs from "fs";
import path from "path";

const MONGODB_URI = "mongodb://localhost:27017/college-discovery";

// Note: Ensure this matches the Mongoose Schema you updated in models/College.ts
const CollegeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    location: { city: { type: String, required: true }, state: { type: String, required: true } },
    establishedYear: { type: Number },
    type: { type: String, required: true, default: 'Private' },
    coverImage: { type: String, default: '' },
    logo: { type: String, default: '' },
    about: { type: String, default: '' },
    ranking: { type: mongoose.Schema.Types.Mixed },
    course: { type: String, default: '' },
    fees: { type: String, default: '' },
    duration: { type: String, default: '' },
    modeOfExamination: { type: String, default: '' },
    cutoffCriteria: { type: String, default: '' },
    lastDateToApply: { type: String, default: '' },
    averagePackage: { type: String, default: '' },
    url: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now },
});

const College = mongoose.models.College || mongoose.model("College", CollegeSchema);

async function seed() {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await College.deleteMany({});
    console.log("Cleared existing colleges...");

    // Read new data
    const dataPath = path.resolve('./data/colleges.json');
    if (!fs.existsSync(dataPath)) {
        console.error("Colleges data file not found at", dataPath);
        process.exit(1);
    }

    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const collegesData = JSON.parse(rawData);

    // Map the flattened JSON objects to our Mongoose schema properties
    const mappedColleges = collegesData.map((data, index) => {
        // Simple location parser (assumes "City, State" or just "State")
        let city = "";
        let state = "";
        if (data.Location) {
            const parts = data.Location.split(',');
            if (parts.length > 1) {
                city = parts[0].trim();
                state = parts[1].trim();
            } else {
                state = parts[0].trim();
                city = parts[0].trim(); // Fallback
            }
        }

        // Generate a valid slug from the name
        const slug = data.Name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, '') + (index > 0 ? `-${index}` : '');

        return {
            name: data.Name,
            slug: slug,
            location: { city, state },
            // Assign defaults since JSON doesn't provide these consistently yet
            type: "Private",
            establishedYear: undefined,
            about: `Learn more about ${data.Name} and its programs.`,

            // The exact new mapping points
            logo: data.logo_url || data.college_logo_url || "",
            coverImage: data.campus_image || "",
            ranking: data.nirf_rank !== "N/A" ? data.nirf_rank : undefined,
            course: data.Course || "",
            fees: data.Fees || "",
            duration: data.Duration || "",
            modeOfExamination: data.Mode_of_Examination || "",
            cutoffCriteria: data.Cutoff_Criteria || "",
            lastDateToApply: data.Last_Date_to_Apply || "",
            averagePackage: data.Average_Package || "",
            url: data.URL || ""
        };
    });

    console.log(`Inserting ${mappedColleges.length} colleges into MongoDB...`);

    try {
        await College.insertMany(mappedColleges, { ordered: false });
        console.log("Seeding complete! Successfully inserted colleges.");
    } catch (error) {
        if (error.code === 11000) {
            console.log("Seeding partially completed, some duplicate slugs were skipped.");
        } else {
            console.error("Error during insertion:", error);
        }
    }

    process.exit(0);
}

seed().catch(console.error);
