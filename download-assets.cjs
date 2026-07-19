const fs = require('fs');
const path = require('path');
const https = require('https');

const map = JSON.parse(fs.readFileSync('asset-map.json', 'utf8'));

// Helper function to download file
function download(url, dest) {
  return new Promise((resolve, reject) => {
    // If we have local parameters (like lh3.googleusercontent.com/...) make sure to download standard size or append =w800
    let finalUrl = url;
    if (url.includes('googleusercontent.com') && !url.includes('=')) {
      finalUrl = url + '=w800';
    }

    const file = fs.createWriteStream(dest);
    https.get(finalUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    }, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${finalUrl}' (${response.statusCode})`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function start() {
  const entries = Object.entries(map);
  console.log(`Starting download of ${entries.length} remote assets...`);

  for (let i = 0; i < entries.length; i++) {
    const [url, relativePath] = entries[i];
    const dest = path.join('output', relativePath);

    // Ensure dir exists
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    console.log(`[${i+1}/${entries.length}] Downloading ${url} -> ${dest}...`);
    try {
      await download(url, dest);
    } catch (err) {
      console.error(`Error downloading ${url}:`, err.message);
    }
  }
  console.log('All downloads finished.');
}

start();
