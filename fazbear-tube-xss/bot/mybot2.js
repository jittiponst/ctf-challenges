const puppeteer = require("puppeteer");
require("dotenv").config();

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

(async () => {
  try {
    // Determine host based on environment
    // Default to localhost:8080 for Mac
    let host = "localhost:8080";

    // Check if running in Docker (from environment variable)
    if (process.env.DOCKER_ENV === "true") {
      host = "web";
    }

    console.log(`📌 Bot connecting to: http://${host}`);

    const browser = await puppeteer.launch({
      headless: process.env.DOCKER_ENV === "true" ? "new" : false,  // "new" for Docker, false for Mac debugging
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
      ],
    });

    const page = await browser.newPage();
    await page.setDefaultNavigationTimeout(60000);
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3"
    );

    console.log("กำลังเปิดหน้าเว็บ...");

    await page.goto(`http://${host}/index.php`, {
      waitUntil: "networkidle2",
    });

    console.log("✅ Connected to:", page.url());

    const flag = process.env.FLAG;
    console.log("📌 ค่าของ flag:", flag);

    if (flag) {
      const currentURL = new URL(page.url());
      const domain = currentURL.hostname;

      await page.setCookie({
        name: "flag",
        value: flag,
        domain: domain,
        path: "/",
        httpOnly: false,
        secure: false,
      });

      console.log("✅ ตั้งค่าคุกกี้ flag สำเร็จ");

      const cookies = await page.cookies();
      console.log("🎯 คุกกี้ที่ตั้งค่าแล้ว:", cookies);
    } else {
      console.log("⚠️ ไม่มีค่าของ `FLAG` ใน .env");
    }

    while (true) {
      await page.goto(`http://${host}/index.php`, {
        waitUntil: "networkidle2",
      });

      console.log("กำลังตรวจสอบลิงก์ในคอมเมนต์...");
      await delay(2000);

      const links = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("ul li a")).map(
          (link) => link.href
        );
      });

      if (links.length === 0) {
        console.log("ไม่พบลิงก์ในคอมเมนต์");
      } else {
        console.log(`พบ ${links.length} ลิงก์`);

        for (const link of links) {
          try {
            // Rewrite localhost:8080 URLs to web when in Docker
            let targetLink = link;
            if (process.env.DOCKER_ENV === "true") {
              targetLink = link.replace(/http:\/\/localhost:8080\//g, "http://web/");
              targetLink = targetLink.replace(/http:\/\/localhost\//g, "http://web/");
            }
            console.log(`กำลังกดลิงก์: ${targetLink}`);
            await page.goto(targetLink);
            await delay(2000);
          } catch (error) {
            console.log("Error clicking link:", error.message);
          }
        }
      }

      await delay(15000);
    }
  } catch (error) {
    console.log("Bot error:", error);
  }
})();
