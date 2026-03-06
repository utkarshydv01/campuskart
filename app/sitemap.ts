import { MetadataRoute } from 'next';
import connectDB from "@/lib/mongodb";
import College from "@/models/College";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

    // Base routes
    const routes = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/colleges`,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/compare`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        },
    ];

    try {
        await connectDB();
        const colleges = await College.find({}, 'slug updatedAt').lean();

        const collegeRoutes = colleges.map((college: any) => ({
            url: `${baseUrl}/colleges/${college.slug}`,
            lastModified: college.updatedAt || new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }));

        return [...routes, ...collegeRoutes];
    } catch (err) {
        console.error("Sitemap generation error", err);
        return routes;
    }
}
