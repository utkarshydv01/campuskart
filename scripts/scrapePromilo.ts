import axios from 'axios';
import * as cheerio from 'cheerio';
import fs from 'fs';
import path from 'path';

interface CollegeData {
    name: string;
    location: string;
    course: string;
    fees: string;
    duration: string;
    url: string;
}

function cleanText(text: string) {
    return text.replace(/\s+/g, ' ').trim();
}

async function scrapePromilo() {
    // We can see the college listing in `a` tags which usually have href starting with `/courses-description...`
    const url = 'https://www.promilo.com/courses-listing/b-e-b-tech-course-under-engineering-colleges-located-in-delhi-ncr';
    console.log(`Fetching from ${url}...`);

    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);
        const colleges: CollegeData[] = [];

        // Selecting anchor tags that link to specific courses
        $('a[href^="/courses-description/"]').each((index, element) => {
            const urlPath = $(element).attr('href') || '';
            const fullUrl = `https://www.promilo.com${urlPath}`;

            // From our cURL output, the structure looks like:
            // <a>
            //   <img />
            //   <h3>College Name</h3>
            //   <div>Engineering...</div>
            //   <div>Location</div>
            //   <div>Course Name</div>
            //   <div>Fees</div>
            //   <div>Duration</div>
            // </a>

            const name = $(element).find('h3').text().trim();
            const divs = $(element).find('div').toArray();

            // Typically:
            // divs[0] = Category
            // divs[1] = Location
            // divs[2] = Course
            // divs[3] = Fees
            // divs[4] = Duration

            if (name && divs.length >= 5) {
                const categoryRaw = $(divs[0]).text();
                const locationRaw = $(divs[1]).text();
                const courseRaw = $(divs[2]).text();
                const feesRaw = $(divs[3]).text();
                const durationRaw = $(divs[4]).text();

                colleges.push({
                    name: cleanText(name),
                    location: cleanText(locationRaw),
                    course: cleanText(courseRaw),
                    fees: cleanText(feesRaw).replace('Total Average Fees', '').trim(),
                    duration: cleanText(durationRaw).replace('Course Duration', '').trim(),
                    url: fullUrl
                });
            }
        });

        // Deduplicate by URL or Name+Course since there might be duplicate listings
        const uniqueCollegesMap = new Map<string, CollegeData>();
        colleges.forEach(c => {
            const key = `${c.name}-${c.course}`;
            if (!uniqueCollegesMap.has(key)) {
                uniqueCollegesMap.set(key, c);
            }
        });

        const uniqueColleges = Array.from(uniqueCollegesMap.values());

        console.log(`Scraped ${uniqueColleges.length} unique college courses.`);

        const csvHeader = 'Name,Location,Course,Fees,Duration,URL\n';
        const csvRows = uniqueColleges.map(c => `"${c.name}","${c.location}","${c.course}","${c.fees}","${c.duration}","${c.url}"`).join('\n');

        const outputPath = path.join(process.cwd(), 'data', 'scraped_colleges.csv');
        fs.writeFileSync(outputPath, csvHeader + csvRows);
        console.log(`Data saved to ${outputPath}`);
    } catch (error) {
        console.error('Error scraping:', error);
    }
}

scrapePromilo();
