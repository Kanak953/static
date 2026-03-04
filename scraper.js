const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const urls = [
    { url: 'https://trappedmc.com/', file: 'index.html' },
    { url: 'https://trappedmc.com/updates', file: 'updates/index.html' },
    { url: 'https://trappedmc.com/leaderboards', file: 'leaderboards/index.html' },
    { url: 'https://trappedmc.com/market', file: 'market/index.html' },
    { url: 'https://trappedmc.com/resources/rules', file: 'resources/rules/index.html' }
];

const basePath = path.join(__dirname, 'trappedmc.com');

async function scrape() {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Set a typical viewport so styles look right
    await page.setViewport({ width: 1920, height: 1080 });

    for (const { url, file } of urls) {
        console.log(`Scraping ${url}...`);

        // Wait until there are no more than 0 network connections for at least 500 ms.
        // This ensures the React SPA finishes fetching its API data.
        await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });

        let html = await page.content();

        // Remove the React JavaScript bundles so the app doesn't try to hydrate and fetch missing APIs locally
        html = html.replace(/<script[^>]*src="[^"]*\/vendors\.[a-z0-9]+\.js"[^>]*><\/script>/g, '');
        html = html.replace(/<script[^>]*src="[^"]*\/main\.[a-z0-9]+\.js"[^>]*><\/script>/g, '');

        const filePath = path.join(basePath, file);

        // Ensure directory exists
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(filePath, html, 'utf8');
        console.log(`Saved to ${filePath}`);
    }

    await browser.close();
    console.log('Finished scraping all pages!');
}

scrape().catch(console.error);
