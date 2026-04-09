const puppeteer = require('puppeteer');
const fs = require('fs');

async function capture() {
  const browser = await puppeteer.launch();
  
  // 1. Capture Sushi Bai Kiyoshi
  try {
    const page1 = await browser.newPage();
    await page1.setViewport({ width: 1280, height: 800 });
    await page1.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 10000 });
    await page1.screenshot({ path: 'images/project1.png' });
    console.log('Project 1 Captured');
  } catch(e) { console.error('P1 Fail', e.message); }

  // 3. Capture Next.js DCSA Portal
  try {
    const page3 = await browser.newPage();
    await page3.setViewport({ width: 1280, height: 800 });
    await page3.goto('http://localhost:3001', { waitUntil: 'networkidle2', timeout: 10000 });
    await page3.screenshot({ path: 'images/project3.png' });
    console.log('Project 3 Captured');
  } catch(e) { console.error('P3 Fail', e.message); }

  // 4. Capture Express Lab Web Shop
  try {
    const page4 = await browser.newPage();
    await page4.setViewport({ width: 1280, height: 800 });
    await page4.goto('http://localhost:8080', { waitUntil: 'networkidle2', timeout: 10000 }); // Wait for Webpack dev server
    await page4.screenshot({ path: 'images/project4.png' });
    console.log('Project 4 Captured');
  } catch(e) { console.error('P4 Fail', e.message); }

  await browser.close();
}

capture();
