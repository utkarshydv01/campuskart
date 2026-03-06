import { NextRequest, NextResponse } from "next/server";
import collegesData from "@/data/colleges.json";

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

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);

    const query = searchParams.get("q")?.toLowerCase() || "";
    const course = searchParams.get("course")?.toLowerCase() || "";
    const location = searchParams.get("location")?.toLowerCase() || "";
    const city = searchParams.get("city")?.toLowerCase() || "";
    const sort = searchParams.get("sort") || "name"; // name | fees_asc | fees_desc | pkg_asc | pkg_desc
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "12", 10);

    let results: CollegeEntry[] = [...(collegesData as CollegeEntry[])];

    // Search by name, course, or location
    if (query) {
        results = results.filter(
            (c) =>
                c.Name.toLowerCase().includes(query) ||
                c.Course.toLowerCase().includes(query) ||
                c.Location.toLowerCase().includes(query)
        );
    }

    // Filter by course/branch
    if (course) {
        results = results.filter((c) => c.Course.toLowerCase().includes(course));
    }

    // Filter by location
    if (location) {
        results = results.filter((c) => c.Location.toLowerCase().includes(location));
    }

    // Filter by city (matches the city portion before the comma)
    if (city) {
        results = results.filter((c) => {
            const cityPart = c.Location.split(",")[0].trim().toLowerCase();
            return cityPart === city || cityPart.includes(city);
        });
    }

    // Parse number from fee/package string (e.g. "15.67 L" → 15.67, "8.5 LPA" → 8.5)
    const parseNum = (str: string): number => {
        const num = parseFloat(str.replace(/[^\d.]/g, ""));
        return isNaN(num) ? 0 : num;
    };

    // Sort
    switch (sort) {
        case "fees_asc":
            results.sort((a, b) => parseNum(a.Fees) - parseNum(b.Fees));
            break;
        case "fees_desc":
            results.sort((a, b) => parseNum(b.Fees) - parseNum(a.Fees));
            break;
        case "pkg_desc":
            results.sort((a, b) => parseNum(b.Average_Package || "0") - parseNum(a.Average_Package || "0"));
            break;
        case "pkg_asc":
            results.sort((a, b) => parseNum(a.Average_Package || "0") - parseNum(b.Average_Package || "0"));
            break;
        default:
            results.sort((a, b) => a.Name.localeCompare(b.Name));
    }

    const total = results.length;
    const pages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paged = results.slice(offset, offset + limit);

    // Extract unique values for filter dropdowns
    const allCourses = [...new Set((collegesData as CollegeEntry[]).map((c) => c.Course))].sort();
    const allLocations = [...new Set((collegesData as CollegeEntry[]).map((c) => c.Location))].sort();

    return NextResponse.json({
        colleges: paged,
        total,
        pages,
        page,
        filters: { courses: allCourses, locations: allLocations },
    });
}
