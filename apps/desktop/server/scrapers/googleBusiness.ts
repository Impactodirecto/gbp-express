/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* googleBusiness.ts - apps/desktop/server/scrapers/googleBusiness.ts */
/* Scraper Google Maps con user-agent real y bypass cookies */

import { chromium } from "playwright";

export async function getBusinessDetails(placeUrl: string) {

  const browser = await chromium.launch({
    headless: false,
    slowMo: 120
  });

  // -------------------------------------------------------
  // contexto con user-agent humano
  // -------------------------------------------------------
  const context: BrowserContext = await browser.newContext({
    viewport: { width: 1600, height: 900 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36",
  });

  const page = await context.newPage();
  await page.goto(placeUrl, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(4000);

  // -------------------------------------------------------
  // intento aceptar cookies si aparece
  // -------------------------------------------------------
  try {
    const cookieButton = await page.$("button[aria-label*='Aceptar']");
    if (cookieButton) {
      await cookieButton.click();
      await page.waitForTimeout(2000);
    }
  } catch {}

  // -------------------------------------------------------
  // scroll inicial para forzar carga del panel
  // -------------------------------------------------------
  try {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(1500);
  } catch {}

  const safeWait = async (sel: string) => {
    try {
      await page.waitForSelector(sel, { timeout: 20000 });
    } catch {}
  };

  await safeWait("h1.DUwDvf.lFPIob");
  await safeWait("div.fontDisplayLarge");
  await safeWait("div.fontBodySmall");
  await safeWait("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc");

  const getText = async (sel: string) => {
    try {
      const el = await page.$(sel);
      const t = await el?.textContent();
      return t?.trim() || null;
    } catch {
      return null;
    }
  };

  const getHref = async (sel: string) => {
    try {
      const el = await page.$(sel);
      const h = await el?.getAttribute("href");
      return h || null;
    } catch {
      return null;
    }
  };

  const texts = async (sel: string) => {
    try {
      const els = await page.$$(sel);
      const arr = [];
      for (const el of els) {
        const tx = await el.textContent();
        if (tx) arr.push(tx.trim());
      }
      return arr;
    } catch {
      return [];
    }
  };

  const business = {
    title: await getText("h1.DUwDvf.lFPIob"),
    rating: await getText("div.fontDisplayLarge"),
    reviews: await getText("div.fontBodySmall"),
    address: await getText("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc"),
    website: await getHref("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc a"),
    phone: null as string | null,
  };

  const blocks = await texts("div.lo6YTe.fontBodyMedium.kR99db.fdlkmkc");
  for (const b of blocks) {
    if (/\d{2,}/.test(b)) {
      business.phone = b;
    }
  }

  return business;
}
