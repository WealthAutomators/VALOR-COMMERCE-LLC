/**
 * Downloads curated Unsplash images for VALOR COMMERCE LLC.
 * Uses direct images.unsplash.com URLs — no API key required or committed.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

/** Primary product photos — lifestyle / editorial oriented */
const PRODUCT_IMAGES = {
  "electric-kettle": ["photo-1570222096853-7762faff523e", "photo-1517668808822-9ebb02f2a0e6"],
  "coffee-grinder": ["photo-1495474472287-4d71bcdd2085", "photo-1447933601403-0c6688de566e"],
  "bath-towel-set": ["photo-1616486338812-3dadae4b4ace", "photo-1584622650111-993a426fbf0a"],
  "yoga-mat": ["photo-1544367567-0f2fcb009e0b", "photo-1592432670736-3299669ea351"],
  "dog-bed": ["photo-1583511655852-d21ac8a622af", "photo-1548199973-03cce0cfb87f"],
  "soft-plush-blanket": ["photo-1519689680058-324335c77eba", "photo-1515488042361-ee00e5178171"],
  "ceramic-wireless-charger": ["photo-1583394838336-acd9777362a6", "photo-1558618666-fcd25c85cd64"],
  "portable-power-bank-slim": ["photo-1609091839311-d5365f9ff1c5", "photo-1625728744080-077785a06511"],
  "smart-home-hub-mini": ["photo-1558002038-1055907df827", "photo-1543515245-324be289ddeb"],
  "linen-table-runner": ["photo-1616486327342-c4ada60c33e5", "photo-1618221195710-e982f1f8752b"],
  "cast-iron-skillet": ["photo-1556911221-bff31c812bea", "photo-1556912172-2b0c790c0b4f"],
  "marble-soap-dispenser": ["photo-1620626011764-996317b8d101", "photo-1631889992164-882aae16d807"],
  "wooden-abacus-set": ["photo-1503454535920-2a2bab2645a2", "photo-1587654780291-39c9404d746b"],
  "science-experiment-kit": ["photo-1532094349884-543bc11b234d", "photo-1566576912321-d58ddd7a6088"],
  "elevated-pet-bowl-stand": ["photo-1450778869180-41d0601e046e", "photo-1516734212186-a967f81ad0d4"],
  "clay-face-mask-duo": ["photo-1570172619644-df0cb7bf0a08", "photo-1556228720-195a672e8a03"],
  "rosewater-toner-mist": ["photo-1612817288484-6f916006177a", "photo-1522335780783-8b0812a2bb33"],
  "insulated-hiking-bottle": ["photo-1523362628745-0d3699669070", "photo-1553062407-98eeb64c6a62"],
  "camping-picnic-blanket": ["photo-1504280390367-361c6d9f38f4", "photo-1478131143081-80f7f84ca84d"],
  "cork-desk-organizer": ["photo-1593062096039-9a26b09da705", "photo-1486312338219-ce68d2c6f44d"],
  "linen-pinboard": ["photo-1497366216548-37526070297c", "photo-1524758631624-e2822e304c36"],
  "woven-crossbody-bag": ["photo-1590874103328-eac38a683ce7", "photo-1548036328-c9fa89d128fa"],
  "cashmere-blend-scarf": ["photo-1520903920244-4e0f4f8b3b5f", "photo-1434389677669-e08b4cac3105"],
  "silicone-feeding-set": ["photo-1515488042361-ee00e5178171", "photo-1555252337-59f4fe5e5c77"],
  "wooden-puzzle-map": ["photo-1558068710-1c8e0857584f", "photo-1596462502278-27bfdc403348"],
  "magnetic-tile-builders": ["photo-1566576912321-d58ddd7a6088", "photo-1515488042361-ee00e5178171"],
  "weighted-sleep-mask": ["photo-1541781774459-bb2af2f05b55", "photo-1506126613408-eca07ce68773"],
  "herbal-bath-soak-set": ["photo-1608571428392-a4c1a89f9949", "photo-1515377905703-c4788e51af15"],
  "packing-cube-set": ["photo-1553062407-98eeb64c6a62", "photo-1469854523086-cc02fe5d8800"],
  "weekender-duffel": ["photo-1547949003-9792a7504d30", "photo-1553062407-98eeb64c6a62"],
  "modular-shelf-baskets": ["photo-1586023492125-27b2c045efd7", "photo-1595428774223-ef52624120d2"],
  "ceramic-table-lamp": ["photo-1507473885765-e6ed057f782c", "photo-1513506003901-1e6a229e2d15"],
};

const CATEGORY_IMAGES = {
  electronics: "photo-1518770660439-4636190af475",
  "home-kitchen": "photo-1556911221-bff31c812bea",
  bathroom: "photo-1620626011764-996317b8d101",
  "educational-toys": "photo-1587654780291-39c9404d746b",
  "pet-supplies": "photo-1548199973-03cce0cfb87f",
  beauty: "photo-1612817288484-6f916006177a",
  "sports-outdoors": "photo-1551632811-561732d1e306",
  "office-supplies": "photo-1497366216548-37526070297c",
  "fashion-accessories": "photo-1483985988355-763728e1935b",
  "baby-products": "photo-1515488042361-ee00e5178171",
  "toys-games": "photo-1558068710-1c8e0857584f",
  "health-wellness": "photo-1544367567-0f2fcb009e0b",
  travel: "photo-1488646953014-85cb44e25828",
  storage: "photo-1595428774223-ef52624120d2",
  lighting: "photo-1513506003901-1e6a229e2d15",
};

const SITE_IMAGES = [
  { file: "hero/hero-1.jpg", width: 2200, photoId: "photo-1616486327342-c4ada60c33e5" },
  { file: "banners/about.jpg", width: 1600, photoId: "photo-1600210492486-724fe5c67fb0" },
  { file: "banners/featured.jpg", width: 1600, photoId: "photo-1600585154340-be6161a56a0c" },
  { file: "banners/promo-1.jpg", width: 1600, photoId: "photo-1618221195710-e982f1f8752b" },
  { file: "banners/edit-slow-mornings.jpg", width: 1200, photoId: "photo-1495474472287-4d71bcdd2085" },
  { file: "banners/edit-workdays.jpg", width: 1200, photoId: "photo-1486312338219-ce68d2c6f44d" },
  { file: "banners/edit-home-comforts.jpg", width: 1200, photoId: "photo-1616486327342-c4ada60c33e5" },
  { file: "banners/edit-weekend.jpg", width: 1200, photoId: "photo-1469854523086-cc02fe5c8800" },
  { file: "banners/edit-upgrades.jpg", width: 1200, photoId: "photo-1556912172-2b0c790c0b4f" },
];

const FALLBACK = [
  "photo-1618221195710-e982f1f8752b",
  "photo-1600585154526-990dced4db0d",
  "photo-1616486327342-c4ada60c33e5",
  "photo-1556911221-bff31c812bea",
  "photo-1497366216548-37526070297c",
  "photo-1488646953014-85cb44e25828",
  "photo-1507473885765-e6ed057f782c",
  "photo-1544367567-0f2fcb009e0b",
  "photo-1570172619644-df0cb7bf0a08",
  "photo-1586023492125-27b2c045efd7",
];

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "ValorCommerceLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

function buildTargets() {
  const targets = [...SITE_IMAGES];

  for (const [slug, photoId] of Object.entries(CATEGORY_IMAGES)) {
    targets.push({ file: `categories/${slug}.jpg`, width: 900, photoId });
  }

  for (const [slug, ids] of Object.entries(PRODUCT_IMAGES)) {
    targets.push({ file: `products/${slug}-1.jpg`, width: 900, photoId: ids[0] });
    targets.push({ file: `products/${slug}-2.jpg`, width: 900, photoId: ids[1] || ids[0] });
  }

  for (let i = 1; i <= 8; i++) {
    targets.push({
      file: `reviews/review-${i}.jpg`,
      width: 600,
      photoId: FALLBACK[i % FALLBACK.length],
    });
  }

  return targets;
}

async function main() {
  const targets = buildTargets();
  console.log(`Downloading ${targets.length} images for VALOR COMMERCE LLC...\n`);

  const usedHashes = new Set();
  let success = 0;
  let failed = 0;
  let fallbackIdx = 0;

  for (const target of targets) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    const tryIds = [target.photoId, ...FALLBACK.slice(fallbackIdx, fallbackIdx + 3)];
    let saved = false;

    for (const photoId of tryIds) {
      try {
        const buf = await download(unsplashUrl(photoId, target.width));
        const hash = crypto.createHash("sha256").update(buf).digest("hex");
        if (usedHashes.has(hash) && photoId !== target.photoId) continue;

        fs.writeFileSync(dest, buf);
        usedHashes.add(hash);
        saved = true;
        success++;
        console.log(`✓ ${target.file}`);
        break;
      } catch (err) {
        console.warn(`  retry ${target.file}: ${err.message}`);
      }
    }

    if (!saved) {
      failed++;
      console.error(`✗ ${target.file}`);
    }
    fallbackIdx = (fallbackIdx + 1) % FALLBACK.length;
  }

  const aboutSvg = path.join(PUBLIC, "banners", "about.svg");
  if (fs.existsSync(aboutSvg)) {
    fs.writeFileSync(
      aboutSvg,
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="#F5F1EA"/>
  <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#202522" font-family="Georgia, serif" font-size="42">VALOR COMMERCE LLC</text>
  <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#C7A76C" font-family="system-ui, sans-serif" font-size="20">Made for the Way You Live.</text>
</svg>`
    );
  }

  console.log(`\nDone: ${success} downloaded, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
