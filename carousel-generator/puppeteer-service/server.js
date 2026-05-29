/**
 * ============================================
 * Puppeteer Render Service
 * ============================================
 * Microserviço que recebe HTML via POST /render
 * e devolve um PNG renderizado pixel-perfect.
 *
 * Uso pelo N8N:
 *   POST http://localhost:3000/render
 *   { "html": "<html>...</html>", "width": 1080, "height": 1080 }
 *
 * Instalação no VPS:
 *   cd puppeteer-service
 *   npm install
 *   pm2 start server.js --name puppeteer-render
 * ============================================
 */

const express = require('express');
const puppeteer = require('puppeteer');

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PORT || 3000;

// Browser persistente (mais rápido que abrir/fechar a cada request)
let browser;
async function getBrowser() {
  if (!browser || !browser.isConnected()) {
    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--font-render-hinting=none'
      ]
    });
  }
  return browser;
}

app.post('/render', async (req, res) => {
  const { html, width = 1080, height = 1080 } = req.body;

  if (!html) {
    return res.status(400).json({ error: 'html é obrigatório no body' });
  }

  let page;
  try {
    const b = await getBrowser();
    page = await b.newPage();

    await page.setViewport({ width, height, deviceScaleFactor: 2 });
    await page.setContent(html, { waitUntil: 'networkidle0' });

    // Espera fontes do Google carregarem
    await page.evaluate(() => document.fonts.ready);

    const png = await page.screenshot({
      type: 'png',
      omitBackground: false,
      clip: { x: 0, y: 0, width, height }
    });

    res.set('Content-Type', 'image/png');
    res.set('Content-Disposition', 'inline; filename="slide.png"');
    res.send(png);
  } catch (err) {
    console.error('[render error]', err);
    res.status(500).json({ error: err.message });
  } finally {
    if (page) await page.close();
  }
});

app.get('/health', (_, res) => res.json({ ok: true, uptime: process.uptime() }));

app.listen(PORT, () => {
  console.log(`Puppeteer render service rodando em http://localhost:${PORT}`);
});
