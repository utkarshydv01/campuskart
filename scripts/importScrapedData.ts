import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import mongoose from 'mongoose';

// Directly reference models to ensure they're loaded
import College from '../models/College';
import Course from '../models/Course';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/college';

async function importScrapedData() {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const csvPath = path.join(process.cwd(), 'data', 'scraped_colleges.csv');
    if (!fs.existsSync(csvPath)) {
        console.error(`CSV file not found at ${csvPath}`);
        process.exit(1);
    }

    const fileContent = fs.readFileSync(csvPath, 'utf-8');
    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
    }) as Array<Record<string, string>>;

    console.log(`Loaded ${records.length} records. Beginning processing...`);

    let importedColleges = 0;
    let importedCourses = 0;

    for (const record of records) {
        // record has: Name, Location, Course, Fees, Duration, URL
        const collegeName = record.Name;
        const locationStr = record.Location;
        const locationParts = locationStr.split(',').map((s: string) => s.trim());
        const city = locationParts[0];
        const state = locationParts.length > 1 ? locationParts[1] : locationParts[0];
        const courseName = record.Course;
        let feesRaw = record.Fees; // E.g., "17.52 L", "8 L"

        let numericFees = 0;
        if (feesRaw.includes('L')) {
            numericFees = parseFloat(feesRaw.replace('L', '').trim()) * 100000;
        } else {
            // Unlikely based on observed data, but a fallback
            numericFees = parseFloat(feesRaw.replace(/[^0-9.-]+/g, '')) || 0;
        }

        const slug = collegeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

        try {
            // Find or create college
            let college = await College.findOne({ slug });

            if (!college) {
                college = new College({
                    name: collegeName,
                    slug: slug,
                    location: {
                        city: city || 'Delhi NCR',
                        state: state || 'Delhi NCR'
                    },
                    type: 'Private', // Assuming mostly private for NCR unless known otherwise
                    about: `A prominent institute located in ${city || locationStr} offering leading engineering programs.`,
                });
                await college.save();
                importedColleges++;
                console.log(`Added college: ${collegeName}`);
            }

            // Check if course already exists for this college
            // Let's assume level is 'UG'
            const existingCourse = await Course.findOne({
                collegeId: college._id,
                name: courseName
            });

            if (!existingCourse) {
                const newCourse = new Course({
                    collegeId: college._id,
                    name: courseName,
                    level: 'UG',
                    fees: numericFees,
                    duration: record.Duration || '4 YEAR'
                });
                await newCourse.save();
                importedCourses++;
                console.log(`Added course ${courseName} to ${collegeName}`);
            }

        } catch (error) {
            console.error(`Error processing ${collegeName}:`, error);
        }
    }

    console.log('--- Import Complete ---');
    console.log(`New Colleges: ${importedColleges}`);
    console.log(`New Courses: ${importedCourses}`);

    mongoose.connection.close();
}

importScrapedData().catch(console.error);
