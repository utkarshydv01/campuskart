import fs from "node:fs";
import path from "node:path";
import axios from "axios";
import * as cheerio from "cheerio";

// --- CONFIG ---
const COLLEGES_PATH = path.resolve("./data/colleges.json");
const CAMPUS_DIR = path.resolve("./public/college-images");
const LOGO_DIR = path.resolve("./public/college-logos");
const DELAY_MS = 1000;
const MIN_CAMPUS_SIZE = 10 * 1024; // 10KB
const MIN_LOGO_SIZE = 1024;        // 1KB

const UA = "CollegeDiscoveryBot/1.0 (educational; campus-image-fetch)";
const HEADERS = { "User-Agent": UA, Accept: "image/*,*/*" };

// Ensure directories
fs.mkdirSync(CAMPUS_DIR, { recursive: true });
fs.mkdirSync(LOGO_DIR, { recursive: true });

// --- HELPERS ---
function toSlug(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
}

async function downloadImage(url, dest, minSize) {
    try {
        const res = await axios.get(url, {
            responseType: "arraybuffer",
            timeout: 15000,
            headers: HEADERS,
            maxRedirects: 5,
        });
        const buf = Buffer.from(res.data);
        if (buf.length < minSize) return { ok: false, reason: `too small (${buf.length}B)` };
        fs.writeFileSync(dest, buf);
        return { ok: true, size: buf.length };
    } catch (err) {
        return { ok: false, reason: err.message?.substring(0, 60) || "unknown error" };
    }
}

// --- CAMPUS IMAGE SOURCES ---

async function tryCampusWikipediaRest(name) {
    try {
        const encoded = encodeURIComponent(name.replace(/ /g, "_"));
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`;
        const res = await axios.get(url, { timeout: 10000, headers: { "User-Agent": UA } });
        const data = res.data;
        if (data.originalimage?.source) {
            return data.originalimage.source.replace(/\/(\d+)px-/, "/800px-");
        }
        if (data.thumbnail?.source) {
            return data.thumbnail.source.replace(/\/(\d+)px-/, "/800px-");
        }
    } catch {}
    return null;
}

async function tryCampusWikipediaSearch(name) {
    try {
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name)}&format=json&srlimit=1`;
        const res = await axios.get(searchUrl, { timeout: 10000, headers: { "User-Agent": UA } });
        const results = res.data?.query?.search;
        if (!results?.length) return null;
        const title = results[0].title;
        const pageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
        const pageRes = await axios.get(pageUrl, { timeout: 10000, headers: { "User-Agent": UA } });
        const $ = cheerio.load(pageRes.data);
        for (const sel of [".infobox img", ".infobox-image img", ".thumb img"]) {
            const img = $(sel).first();
            if (img.length) {
                let src = img.attr("src") || "";
                if (src.startsWith("//")) src = "https:" + src;
                if (src.includes("wikimedia") || src.includes("wikipedia")) {
                    return src.replace(/\/(\d+)px-/, "/800px-");
                }
            }
        }
    } catch {}
    return null;
}

// --- LOGO SOURCES ---

async function tryLogoClearbit(url) {
    try {
        const domain = new URL(url).hostname.replace("www.", "");
        const logoUrl = `https://logo.clearbit.com/${domain}`;
        // Quick HEAD to see if it exists
        await axios.head(logoUrl, { timeout: 5000, headers: { "User-Agent": UA } });
        return logoUrl;
    } catch {}
    return null;
}

async function tryLogoWikipedia(name) {
    try {
        const encoded = encodeURIComponent(name.replace(/ /g, "_"));
        const url = `https://en.wikipedia.org/wiki/${encoded}`;
        const res = await axios.get(url, { timeout: 10000, headers: { "User-Agent": UA } });
        const $ = cheerio.load(res.data);
        const imgs = $(".infobox-image img, .infobox img, .logo img").toArray();
        for (const img of imgs) {
            let src = $(img).attr("src") || "";
            if (src.startsWith("//")) src = "https:" + src;
            if (src.toLowerCase().includes("logo") || src.toLowerCase().includes("seal") || src.toLowerCase().includes("emblem")) {
                return src.replace(/\/(\d+)px-/, "/200px-");
            }
        }
        // Fallback: any infobox image that's small (likely logo)
        const firstInfobox = $(".infobox-image img").first();
        if (firstInfobox.length) {
            let src = firstInfobox.attr("src") || "";
            if (src.startsWith("//")) src = "https:" + src;
            return src.replace(/\/(\d+)px-/, "/200px-");
        }
    } catch {}
    return null;
}

// --- MAIN ---

async function main() {
    const colleges = JSON.parse(fs.readFileSync(COLLEGES_PATH, "utf-8"));
    const total = colleges.length;
    let campusSuccess = 0, campusFail = 0;
    let logoSuccess = 0, logoFail = 0;

    console.log(`\n🏫 Scraping images for ${total} colleges...\n`);

    for (let i = 0; i < total; i++) {
        const college = colleges[i];
        const slug = toSlug(college.Name);
        const campusDest = path.join(CAMPUS_DIR, `${slug}.jpg`);
        const logoDest = path.join(LOGO_DIR, `${slug}.png`);

        console.log(`[${i + 1}/${total}] ${college.Name}`);

        // --- CAMPUS ---
        if (fs.existsSync(campusDest) && fs.statSync(campusDest).size >= MIN_CAMPUS_SIZE) {
            console.log(`  campus: ⏭️  already exists (${Math.round(fs.statSync(campusDest).size / 1024)}KB)`);
            college.campus_image = `/college-images/${slug}.jpg`;
            campusSuccess++;
        } else {
            let campusUrl = await tryCampusWikipediaRest(college.Name);
            if (!campusUrl) campusUrl = await tryCampusWikipediaSearch(college.Name);

            if (campusUrl) {
                const result = await downloadImage(campusUrl, campusDest, MIN_CAMPUS_SIZE);
                if (result.ok) {
                    console.log(`  campus: ✅ saved ${Math.round(result.size / 1024)}KB`);
                    college.campus_image = `/college-images/${slug}.jpg`;
                    campusSuccess++;
                } else {
                    console.log(`  campus: ❌ ${result.reason}`);
                    campusFail++;
                }
            } else {
                console.log(`  campus: ❌ no source found`);
                campusFail++;
            }
        }

        // --- LOGO ---
        if (fs.existsSync(logoDest) && fs.statSync(logoDest).size >= MIN_LOGO_SIZE) {
            console.log(`  logo:   ⏭️  already exists (${Math.round(fs.statSync(logoDest).size / 1024)}KB)`);
            college.logo_url = `/college-logos/${slug}.png`;
            logoSuccess++;
        } else {
            let logoUrl = await tryLogoClearbit(college.URL);
            if (!logoUrl) logoUrl = await tryLogoWikipedia(college.Name);

            if (logoUrl) {
                const result = await downloadImage(logoUrl, logoDest, MIN_LOGO_SIZE);
                if (result.ok) {
                    console.log(`  logo:   ✅ saved ${Math.round(result.size / 1024)}KB`);
                    college.logo_url = `/college-logos/${slug}.png`;
                    logoSuccess++;
                } else {
                    console.log(`  logo:   ❌ ${result.reason}`);
                    logoFail++;
                }
            } else {
                console.log(`  logo:   ❌ no source found`);
                logoFail++;
            }
        }

        // Save progress after each college
        fs.writeFileSync(COLLEGES_PATH, JSON.stringify(colleges, null, 2));

        if (i < total - 1) await sleep(DELAY_MS);
    }

    console.log(`\n${"=".repeat(50)}`);
    console.log(`📊 RESULTS`);
    console.log(`  Campus: ✅ ${campusSuccess} success | ❌ ${campusFail} failed`);
    console.log(`  Logos:  ✅ ${logoSuccess} success | ❌ ${logoFail} failed`);
    console.log(`${"=".repeat(50)}\n`);
}

main().catch(console.error);
