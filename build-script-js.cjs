const fs = require('fs');
const path = require('path');

const map = JSON.parse(fs.readFileSync('asset-map.json', 'utf8'));

// Read courses.ts and events.ts to map their data
const coursesContent = fs.readFileSync('src/data/courses.ts', 'utf8');
const eventsContent = fs.readFileSync('src/data/events.ts', 'utf8');

// Function to replace any mapped URL
function mapUrls(text) {
  let mappedText = text;
  for (const [url, local] of Object.entries(map)) {
    // Escape regex characters of url
    const escapedUrl = url.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(escapedUrl, 'g');
    mappedText = mappedText.replace(regex, local);
  }
  return mappedText;
}

// Write the database snippet for script.js
const coursesMapped = mapUrls(coursesContent);
const eventsMapped = mapUrls(eventsContent);

// Let's parse out and write just the mapped variable arrays: COURSES, TOPICS, PARTNERS, REVIEWS, GALLERY_MOMENTS, WHY_CHOOSE_US, EVENTS_DATA, CATEGORIES
// Rather than complex parsing, we can just compile them by importing or running in a VM, or writing a direct JS file that exports them.
// Let's write a clean JS string of these data objects:

// Let's make an ES Module with the variables
const coursesDataFile = `
// local data courses & events
`;

// Let's evaluate the maps inside node to clean up imports like "import { Course } from '../types';" or "import { GALLERY_MOMENTS } from './courses';"
// We can strip typescript-specific syntax:
let cleanCourses = coursesMapped
  .replace(/import\s+[\s\S]+?from\s+['\"].+?['\"]/g, '')
  .replace(/export\s+const\s+COURSES\s*:\s*Course\[\]\s*=/g, 'const COURSES =')
  .replace(/export\s+const\s+TOPICS\s*=/g, 'const TOPICS =')
  .replace(/export\s+const\s+PARTNERS\s*=/g, 'const PARTNERS =')
  .replace(/export\s+const\s+REVIEWS\s*=/g, 'const REVIEWS =')
  .replace(/export\s+const\s+GALLERY_MOMENTS\s*=/g, 'const GALLERY_MOMENTS =')
  .replace(/export\s+const\s+WHY_CHOOSE_US\s*=/g, 'const WHY_CHOOSE_US =');

let cleanEvents = eventsMapped
  .replace(/import\s+[\s\S]+?from\s+['\"].+?['\"]/g, '')
  .replace(/export\s+interface\s+[\s\S]+?}/g, '')
  .replace(/export\s+const\s+EVENTS_DATA\s*:\s*EventData\[\]\s*=/g, 'const EVENTS_DATA =')
  .replace(/export\s+const\s+CATEGORIES\s*=/g, 'const CATEGORIES =');

const dbSnippet = `
// --- DYNAMIC DATABASE FROM REACT DATA ---

${cleanCourses}

${cleanEvents}

// Export variables to global window so they are fully available
window.COURSES = COURSES;
window.TOPICS = TOPICS;
window.PARTNERS = PARTNERS;
window.REVIEWS = REVIEWS;
window.GALLERY_MOMENTS = GALLERY_MOMENTS;
window.WHY_CHOOSE_US = WHY_CHOOSE_US;
window.EVENTS_DATA = EVENTS_DATA;
window.CATEGORIES = CATEGORIES;
`;

fs.writeFileSync('output/assets/db-snippet.js', dbSnippet);
console.log('Successfully compiled and saved offline database snippet.');
