/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* googleHuman.ts - apps/desktop/server/scrapers/googleHuman.ts */
/* Scraper visible: abre ficha, espera DOM humano y extrae datos */

import { chromium } from "playwright";

export async function getBusinessDetails(placeUrl: string) {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 200
  });

  const context = await browser.newContext({
    viewport: { width: 1500, height: 950 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36"
  });

  const page = await context.newPage();
  await page.goto(placeUrl, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(5000);

  // Scroll y movimientos
  await page.mouse.move(100, 100);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(1500);

  // Safe wait
  const safe = async (sel: string) => {
    try {
      await page.waitForSelector(sel, { timeout: 15000 });
    } catch {}
  };

  await safe("h1.DUwDvf.lFPIob");
  await page.waitForTimeout(4000);
  await safe("div.fontDisplayLarge");
  await safe("div.fontBodySmall");
  await safe("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc");

  const getText = async (sel: string) => {
    try {
      const el = await page.$(sel);
      const txt = await el?.textContent();
      return txt?.trim() || null;
    } catch {
      return null;
    }
  };

  const getHref = async (sel: string) => {
    try {
      const el = await page.$(sel);
      return await el?.getAttribute("href");
    } catch {
      return null;
    }
  };

  const getAll = async (sel: string) => {
    try {
      const els = await page.$$(sel);
      const arr = [];
      for (const el of els) {
        const t = await el.textContent();
        if (t) arr.push(t.trim());
      }
      return arr;
    } catch {
      return [];
    }
  };

  const out: any = {
    title: await getText("h1.DUwDvf.lFPIob"),
    rating: await getText("div.fontDisplayLarge"),
    reviews: await getText("div.fontBodySmall"),
    address: await getText("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc"),
    website: await getHref("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc a"),
    phone: null
  };

  const blocks = await getAll("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc");
  for (const b of blocks) {
    if (/\d{2,}/.test(b)) {
      out.phone = b;
    }
  }

  // Sin cerrar para ver la ventana
  await page.waitForTimeout(20000);

  return out;
}
