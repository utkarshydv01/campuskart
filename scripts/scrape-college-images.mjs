import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';

const DATA_FILE = path.join(process.cwd(), 'data', 'colleges.json');
const OUTPUT_DIR = path.join(process.cwd(), 'public', 'college-images');

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8'
};

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  
  const rawData = await fs.readFile(DATA_FILE, 'utf-8');
  const colleges = JSON.parse(rawData);
  
  let successCount = 0;
  let failCount = 0;
  const failedColleges = [];
  
  for (let i = 0; i < colleges.length; i++) {
    const college = colleges[i];
    const name = college.name || college.Name || college.College_Name;
    if (!name) continue;
    
    // Slug: college name lowercased, spaces replaced with hyphens
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');
    const outputPath = path.join(OUTPUT_DIR, `${slug}.jpg`);
    const relativePath = `/college-images/${slug}.jpg`;
    
    // Check if already exists and size >= 5KB
    if (existsSync(outputPath)) {
      const stat = await fs.stat(outputPath);
      if (stat.size >= 5 * 1024) {
        college.campus_image = relativePath;
        console.log(`[${i+1}/${colleges.length}] Skipped (exists): ${name}`);
        successCount++;
        continue;
      }
    }
    
    console.log(`[${i+1}/${colleges.length}] Processing: ${name}`);
    await delay(1200); // polite delay
    
    try {
      let imageUrl = await trySummaryEndpoint(name);
      if (!imageUrl) {
        imageUrl = await trySearchEndpoint(name);
      }
      
      if (!imageUrl) {
        throw new Error('No image found via Wikipedia API or Search');
      }
      
      console.log(`  -> Found image URL: ${imageUrl}`);
      const buffer = await downloadImage(imageUrl);
      if (!buffer || buffer.length < 5 * 1024) {
        throw new Error(`Image rejected (size ${buffer ? buffer.length : 0} bytes too small or download failed)`);
      }
      
      await fs.writeFile(outputPath, buffer);
      college.campus_image = relativePath;
      console.log(`  -> Saved image: ${relativePath} from ${imageUrl}`);
      successCount++;
    } catch (error) {
      console.error(`  -> Failed: ${error.message}`);
      failCount++;
      failedColleges.push(name);
    }
  }
  
  await fs.writeFile(DATA_FILE, JSON.stringify(colleges, null, 2));
  
  console.log('\n--- Summary ---');
  console.log(`Success: ${successCount}`);
  console.log(`Failed: ${failCount}`);
  if (failedColleges.length > 0) {
    console.log('Failed colleges:');
    failedColleges.forEach(c => console.log(` - ${c}`));
  }
}

async function trySummaryEndpoint(query) {
  const encQuery = encodeURIComponent(query);
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encQuery}`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) return null;
  const data = await res.json();
  
  if (data.originalimage && data.originalimage.source) {
    return data.originalimage.source;
  }
  if (data.thumbnail && data.thumbnail.source) {
    return data.thumbnail.source;
  }
  return null;
}

async function trySearchEndpoint(query) {
  const encQuery = encodeURIComponent(query);
  // Get search results
  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encQuery}&format=json&srlimit=1`;
  const res = await fetch(searchUrl, { headers: HEADERS });
  if (!res.ok) return null;
  const data = await res.json();
  
  if (!data.query || !data.query.search || data.query.search.length === 0) {
    return null;
  }
  
  const title = data.query.search[0].title;
  // Fetch HTML page to scrape infobox
  const pageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
  const pageRes = await fetch(pageUrl, { headers: HEADERS });
  if (!pageRes.ok) return null;
  const html = await pageRes.text();
  
  const $ = cheerio.load(html);
  
  let imgSrc = $('.infobox img').first().attr('src');
  if (!imgSrc) {
    imgSrc = $('.infobox-image img').first().attr('src');
  }
  if (!imgSrc) {
    imgSrc = $('.thumb img').first().attr('src');
  }
  
  if (imgSrc) {
    if (imgSrc.startsWith('//')) {
      imgSrc = 'https:' + imgSrc;
    } else if (imgSrc.startsWith('/')) {
      imgSrc = 'https://en.wikipedia.org' + imgSrc;
    }
    
    return imgSrc;
  }
  
  return null;
}

async function downloadImage(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) {
     console.error(`  -> Fetch error ${res.status} ${res.statusText} for ${url}`);
     return null;
  }
  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

main().catch(console.error);
