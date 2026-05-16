const fs = require('fs');
const path = require('path');

const urls = [
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660481232/movies-app/not-found-bg.png',
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660481232/movies-app/login-bg-desktop.png',
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660153718/movies-app/no-search-results-logo.png',
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660478052/movies-app/avatar-img.png',
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660478052/movies-app/menu-icon.png',
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660478051/movies-app/close-icon.png',
  'https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/movies-app/failure-view-logo.png'
];

async function run() {
  for (const url of urls) {
    const filename = url.split('/').pop();
    const dest = path.join(__dirname, 'src', 'assets', 'images', filename);
    console.log(`Downloading ${filename}...`);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(dest, buffer);
      console.log(`Downloaded ${filename} successfully (${buffer.length} bytes)`);
    } catch (err) {
      console.error(`Failed to download ${filename}`, err);
    }
  }
}

run();
