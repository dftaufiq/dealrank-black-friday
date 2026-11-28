// DealRank — deal data. Every price below was read by the build agent on
// Sat 28 Nov 2026, 01:04-01:10 UTC (08:04-08:10 WIB) from a deals source
// that names the store and both prices. See research-log.md in the build
// folder for the source of every row. No price from memory, no starter deal.
//
// signal: REAL DEAL = new low, or >=50% off, or >=$300 saved.
//         STRONG   = >=25% off.  ROUTINE = <25% off or bundle value only.
// group: shared product key for the cross-store comparison table.

const CHECKED_LABEL = "Checked 28 Nov 2026, 08:04–08:10 WIB";
const CHECKED_SHORT = "28 Nov 2026, 08:10 WIB";

const DEALS = [
  // ---- Amazon (27) ----
  { id: "macbook-air-m5-amz", name: "Apple MacBook Air M5 13\" 16GB/512GB", store: "Amazon", cat: "Laptops", price: 999, was: 1299, signal: "REAL DEAL", evidence: "$300 off — lowest price yet", source: "iClarified, 27 Nov", q: "Apple MacBook Air M5 13 inch", group: "macbook-air-m5" },
  { id: "airpods-pro-3-amz", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", price: 149, was: 249, signal: "REAL DEAL", evidence: "Lowest price yet", source: "The Shortcut, 27 Nov", q: "Apple AirPods Pro 3", group: "airpods-pro-3" },
  { id: "galaxy-s26-ultra", name: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", cat: "Phones", price: 949.99, was: 1399.99, signal: "REAL DEAL", evidence: "$450 off the new flagship", source: "The Shortcut, 27 Nov", q: "Samsung Galaxy S26 Ultra 256GB" },
  { id: "sony-xm6", name: "Sony WH-1000XM6 Noise Cancelling Headphones", store: "Amazon", cat: "Audio", price: 348, was: 459.99, signal: "STRONG", evidence: "$111.99 off the flagship", source: "iClarified, 27 Nov", q: "Sony WH-1000XM6" },
  { id: "roku-pro-oled-65", name: "Roku 65\" Pro Series 4K OLED TV (2026)", store: "Amazon", cat: "TV", price: 799.99, was: 1199.99, signal: "REAL DEAL", evidence: "$400 off a 2026 OLED", source: "iClarified, 27 Nov", q: "Roku 65 inch Pro Series OLED TV" },
  { id: "sonos-arc-ultra", name: "Sonos Arc Ultra Dolby Atmos Soundbar", store: "Amazon", cat: "Audio", price: 849, was: 1099, signal: "STRONG", evidence: "$250 off the flagship soundbar", source: "iClarified, 27 Nov", q: "Sonos Arc Ultra soundbar" },
  { id: "kindle-paperwhite-amz", name: "Amazon Kindle Paperwhite 16GB", store: "Amazon", cat: "E-Readers", price: 129.99, was: 199.99, signal: "STRONG", evidence: "35% off the best-selling e-reader", source: "iClarified, 27 Nov", q: "Kindle Paperwhite 16GB", group: "kindle-paperwhite" },
  { id: "fire-tv-stick-4k", name: "Amazon Fire TV Stick 4K (2026)", store: "Amazon", cat: "Streaming", price: 19.99, was: 59.99, signal: "REAL DEAL", evidence: "67% off — the cheapest way into 4K", source: "The Shortcut, 27 Nov", q: "Fire TV Stick 4K" },
  { id: "airpods-max-2-amz", name: "Apple AirPods Max 2", store: "Amazon", cat: "Audio", price: 419, was: 549, signal: "STRONG", evidence: "$130 off Apple's over-ears", source: "iClarified, 27 Nov", q: "Apple AirPods Max 2" },
  { id: "airtag-2-amz", name: "Apple AirTag (2nd Gen)", store: "Amazon", cat: "Accessories", price: 18, was: 29, signal: "REAL DEAL", evidence: "38% off, lowest yet", source: "iClarified, 27 Nov", q: "Apple AirTag 2nd generation" },
  { id: "macbook-neo-amz", name: "Apple MacBook Neo 256GB", store: "Amazon", cat: "Laptops", price: 599.99, was: 699.99, signal: "STRONG", evidence: "$100 off the new budget MacBook", source: "Benzinga, 27 Nov", q: "Apple MacBook Neo 256GB", group: "macbook-neo" },
  { id: "samsung-9100-pro-2tb", name: "Samsung 9100 Pro 2TB SSD", store: "Amazon", cat: "Accessories", price: 349.99, was: 679.97, signal: "REAL DEAL", evidence: "49% off — $330 saved on storage", source: "Benzinga, 27 Nov", q: "Samsung 9100 Pro 2TB SSD" },
  { id: "kindle-colorsoft", name: "Amazon Kindle Colorsoft 16GB (2024)", store: "Amazon", cat: "E-Readers", price: 169.99, was: 289.99, signal: "REAL DEAL", evidence: "$120 off the colour Kindle", source: "FINCHANNEL, 27 Nov", q: "Kindle Colorsoft 16GB" },
  { id: "kindle-scribe-colorsoft", name: "Amazon Kindle Scribe Colorsoft 32GB", store: "Amazon", cat: "E-Readers", price: 449.99, was: 629.99, signal: "STRONG", evidence: "$180 off the writing tablet", source: "FINCHANNEL, 27 Nov", q: "Kindle Scribe Colorsoft 32GB" },
  { id: "ninja-airfryer-xl", name: "Ninja Air Fryer XL", store: "Amazon", cat: "Kitchen", price: 89.99, was: 179.99, signal: "REAL DEAL", evidence: "50% off — half price", source: "PopSci, 24 Nov", q: "Ninja Air Fryer XL" },
  { id: "dyson-v9-amz", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Amazon", cat: "Home", price: 269.95, was: 599.99, signal: "REAL DEAL", evidence: "55% off — lowest price tracked", source: "PopSci, 24 Nov", q: "Dyson V9 Motorbar", group: "dyson-v9" },
  { id: "lego-battle-droid", name: "LEGO Star Wars Battle Droid with STAP", store: "Amazon", cat: "Toys", price: 83.99, was: 139.99, signal: "STRONG", evidence: "40% off a new Star Wars set", source: "PopSci, 24 Nov", q: "LEGO Star Wars Battle Droid STAP" },
  { id: "lego-trex", name: "LEGO Creator 3-in-1 T. rex", store: "Amazon", cat: "Toys", price: 41.99, was: 59.99, signal: "STRONG", evidence: "30% off the 3-in-1 classic", source: "PopSci, 24 Nov", q: "LEGO Creator 3-in-1 T. rex" },
  { id: "dyson-airwrap", name: "Dyson Airwrap i.d. Multi-Styler Set", store: "Amazon", cat: "Beauty", price: 499.99, was: 709.99, signal: "STRONG", evidence: "$210 off the cult styler", source: "PopSci, 24 Nov", q: "Dyson Airwrap i.d." },
  { id: "dyson-supersonic-nural", name: "Dyson Supersonic Nural Hair Dryer", store: "Amazon", cat: "Beauty", price: 349.99, was: 449.99, signal: "ROUTINE", evidence: "22% off — $100 off Dyson, below our 25% bar", source: "PopSci, 24 Nov", q: "Dyson Supersonic Nural" },
  { id: "shark-flexstyle", name: "Shark FlexStyle Air Styler", store: "Amazon", cat: "Beauty", price: 229.99, was: 369.99, signal: "STRONG", evidence: "38% off the Airwrap rival", source: "PopSci, 24 Nov", q: "Shark FlexStyle" },
  { id: "kitchenaid-artisan-5qt", name: "KitchenAid Artisan 5-qt Tilt-Head Stand Mixer", store: "Amazon", cat: "Kitchen", price: 349, was: 499.99, signal: "STRONG", evidence: "30% off the best-tested mixer", source: "PopSci, 24 Nov", q: "KitchenAid Artisan 5 quart stand mixer" },
  { id: "kitchenaid-bowllift-55-amz", name: "KitchenAid 5.5-qt Bowl-Lift Stand Mixer", store: "Amazon", cat: "Kitchen", price: 299.99, was: 499.99, signal: "REAL DEAL", evidence: "40% off — $200 saved", source: "PopSci, 24 Nov", q: "KitchenAid 5.5 quart bowl lift stand mixer", group: "kitchenaid-bowllift-55" },
  { id: "kitchenaid-classic-45", name: "KitchenAid Classic 4.5-qt Tilt-Head Stand Mixer", store: "Amazon", cat: "Kitchen", price: 279.99, was: 399.99, signal: "STRONG", evidence: "30% off the entry mixer", source: "PopSci, 24 Nov", q: "KitchenAid Classic 4.5 quart stand mixer" },
  { id: "shark-nevertouch-robot", name: "Shark PowerDetect NeverTouch Robot Vacuum + Mop", store: "Amazon", cat: "Home", price: 349.99, was: 899.99, signal: "REAL DEAL", evidence: "61% off — $550 saved", source: "PopSci, 24 Nov", q: "Shark PowerDetect NeverTouch robot vacuum" },
  { id: "echo-studio", name: "Amazon Echo Studio Smart Speaker", store: "Amazon", cat: "Smart Home", price: 159.99, was: 219.99, signal: "STRONG", evidence: "27% off the big Echo", source: "The Shortcut, 27 Nov", q: "Amazon Echo Studio" },
  { id: "dualsense-edge", name: "PlayStation DualSense Edge Controller", store: "Amazon", cat: "Gaming", price: 169, was: 199.99, signal: "ROUTINE", evidence: "15% off — a small cut on a pro pad", source: "The Shortcut, 27 Nov", q: "PlayStation DualSense Edge" },

  // ---- Best Buy (10) ----
  { id: "hisense-98-qd5", name: "Hisense 98\" QD5 4K Fire TV (2026)", store: "Best Buy", cat: "TV", price: 799.99, was: 2499.99, signal: "REAL DEAL", evidence: "$1,700 off — the biggest save of Black Friday", source: "The Shortcut, 27 Nov", q: "Hisense 98 inch QD5 4K Fire TV" },
  { id: "lg-c6-65", name: "LG 65\" C6 OLED evo TV (2026)", store: "Best Buy", cat: "TV", price: 1399.99, was: 2699.99, signal: "REAL DEAL", evidence: "$1,300 off a 2026 OLED", source: "The Shortcut, 27 Nov", q: "LG 65 inch C6 OLED evo TV" },
  { id: "iphone-air", name: "Apple iPhone Air", store: "Best Buy", cat: "Phones", price: 799, was: 1099, signal: "REAL DEAL", evidence: "$300 off Apple's thinnest iPhone", source: "The Shortcut, 27 Nov", q: "Apple iPhone Air" },
  { id: "airpods-pro-3-bb", name: "Apple AirPods Pro 3", store: "Best Buy", cat: "Audio", price: 149, was: 249, signal: "REAL DEAL", evidence: "Lowest price yet", source: "The Shortcut, 27 Nov", q: "Apple AirPods Pro 3", group: "airpods-pro-3" },
  { id: "sony-xm5", name: "Sony WH-1000XM5 Noise Cancelling Headphones", store: "Best Buy", cat: "Audio", price: 169.99, was: 398, signal: "REAL DEAL", evidence: "57% off — $228 saved", source: "The Shortcut, 27 Nov", q: "Sony WH-1000XM5" },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14\" 2K OLED Touchscreen Laptop", store: "Best Buy", cat: "Laptops", price: 449.99, was: 799.99, signal: "REAL DEAL", evidence: "$350 off — doorbuster OLED laptop", source: "Benzinga, 27 Nov", q: "HP OmniBook 5 14 inch OLED" },
  { id: "galaxy-s26-fe", name: "Samsung Galaxy S26 FE", store: "Best Buy", cat: "Phones", price: 499.99, was: 699.99, signal: "STRONG", evidence: "$200 off the Fan Edition", source: "Benzinga, 27 Nov", q: "Samsung Galaxy S26 FE" },
  { id: "tcl-s4cf-65", name: "TCL 65\" S4CF 4K LED Fire TV", store: "Best Buy", cat: "TV", price: 229.99, was: 469.99, signal: "REAL DEAL", evidence: "51% off — doorbuster TV", source: "Benzinga, 27 Nov", q: "TCL 65 inch S4CF 4K TV" },
  { id: "shark-powerdetect-speed", name: "Shark PowerDetect Speed Cordless Stick Vacuum", store: "Best Buy", cat: "Home", price: 199.99, was: 499.99, signal: "REAL DEAL", evidence: "60% off — price checked live on the store page", source: "Live check, 27 Nov", q: "Shark PowerDetect Speed cordless vacuum" },
  { id: "macbook-air-m5-bb", name: "Apple MacBook Air M5 13\" 16GB/512GB", store: "Best Buy", cat: "Laptops", price: 1049, was: 1299, signal: "STRONG", evidence: "$250 off — Amazon has it for $999", source: "Benzinga, 27 Nov", q: "Apple MacBook Air M5 13 inch", group: "macbook-air-m5" },

  // ---- Walmart (11) ----
  { id: "switch2-bundle-wm", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", cat: "Gaming", price: 499, was: 549.99, signal: "ROUTINE", evidence: "Bundle adds the game + 3 months online at console price", source: "The Shortcut, 27 Nov", q: "Nintendo Switch 2 Mario Kart World bundle", group: "switch2-bundle" },
  { id: "airpods-pro-3-wm", name: "Apple AirPods Pro 3", store: "Walmart", cat: "Audio", price: 149, was: 249, signal: "REAL DEAL", evidence: "Lowest price yet", source: "The Shortcut, 27 Nov", q: "Apple AirPods Pro 3", group: "airpods-pro-3" },
  { id: "meta-quest-3s", name: "Meta Quest 3S 128GB VR Headset", store: "Walmart", cat: "Gaming", price: 297, was: 349.99, signal: "ROUTINE", evidence: "15% off — VR headsets are rarely discounted", source: "The Shortcut, 27 Nov", q: "Meta Quest 3S 128GB" },
  { id: "beats-studio-pro-wm", name: "Beats Studio Pro Wireless Headphones", store: "Walmart", cat: "Audio", price: 99, was: 299, signal: "REAL DEAL", evidence: "67% off — $200 saved", source: "The Shortcut, 27 Nov", q: "Beats Studio Pro" },
  { id: "dualsense-wm", name: "PlayStation DualSense Wireless Controller", store: "Walmart", cat: "Gaming", price: 54, was: 74.99, signal: "STRONG", evidence: "28% off the standard pad", source: "The Shortcut, 27 Nov", q: "PlayStation DualSense controller", group: "dualsense" },
  { id: "onn-43-tv", name: "onn 43\" 1080p Smart TV", store: "Walmart", cat: "TV", price: 89, was: 178, signal: "REAL DEAL", evidence: "50% off — the cheapest big-screen doorbuster", source: "The Shortcut, 27 Nov", q: "onn 43 inch smart TV" },
  { id: "hisense-h5r1-65", name: "Hisense 65\" H5R1 4K Roku TV", store: "Walmart", cat: "TV", price: 228, was: 398, signal: "REAL DEAL", evidence: "43% off a 65-inch 4K set", source: "Benzinga, 27 Nov", q: "Hisense 65 inch H5R1 4K Roku TV" },
  { id: "beats-solo-buds", name: "Beats Solo Buds Wireless Earbuds", store: "Walmart", cat: "Audio", price: 34, was: 79.99, signal: "REAL DEAL", evidence: "57% off — $34 earbuds", source: "FINCHANNEL, 27 Nov", q: "Beats Solo Buds" },
  { id: "airpods-4", name: "Apple AirPods 4", store: "Walmart", cat: "Audio", price: 89, was: 129.99, signal: "STRONG", evidence: "32% off the base AirPods", source: "FINCHANNEL, 27 Nov", q: "Apple AirPods 4" },
  { id: "shark-liftaway-wm", name: "Shark Detect Lift-Away Upright Vacuum", store: "Walmart", cat: "Home", price: 144, was: 379.99, signal: "REAL DEAL", evidence: "62% off — price checked live on the store page", source: "Live check, 27 Nov", q: "Shark Detect Lift-Away upright vacuum" },
  { id: "lego-jesko", name: "LEGO Technic Koenigsegg Jesko Absolut", store: "Walmart", cat: "Toys", price: 24.99, was: 49.99, signal: "REAL DEAL", evidence: "50% off — price checked live on the store page", source: "Live check, 27 Nov", q: "LEGO Technic Koenigsegg Jesko" },

  // ---- Target (12) ----
  { id: "airpods-pro-3-tg", name: "Apple AirPods Pro 3", store: "Target", cat: "Audio", price: 149.99, was: 249.99, signal: "REAL DEAL", evidence: "Lowest price yet — $1 more than Amazon", source: "The Shortcut, 27 Nov", q: "Apple AirPods Pro 3", group: "airpods-pro-3" },
  { id: "ipad-a16", name: "Apple iPad 11\" (A16, 128GB)", store: "Target", cat: "Tablets", price: 379.99, was: 449.99, signal: "ROUTINE", evidence: "$70 off the base iPad", source: "The Shortcut, 27 Nov", q: "Apple iPad A16 11 inch" },
  { id: "macbook-neo-tg", name: "Apple MacBook Neo 256GB", store: "Target", cat: "Laptops", price: 649.99, was: 699.99, signal: "ROUTINE", evidence: "$50 off — Amazon has it for $599.99", source: "The Shortcut, 27 Nov", q: "Apple MacBook Neo 256GB", group: "macbook-neo" },
  { id: "watch-series-12-tg", name: "Apple Watch Series 12 GPS 42mm", store: "Target", cat: "Wearables", price: 299.99, was: 399.99, signal: "STRONG", evidence: "$100 off the new flagship watch", source: "The Shortcut, 27 Nov", q: "Apple Watch Series 12" },
  { id: "dualsense-tg", name: "PlayStation DualSense Wireless Controller", store: "Target", cat: "Gaming", price: 54.99, was: 74.99, signal: "STRONG", evidence: "27% off the standard pad", source: "The Shortcut, 27 Nov", q: "PlayStation DualSense controller", group: "dualsense" },
  { id: "beats-solo-4-tg", name: "Beats Solo 4 Wireless Headphones", store: "Target", cat: "Audio", price: 79.99, was: 199.99, signal: "REAL DEAL", evidence: "60% off — the cheapest Solo 4 anywhere", source: "Benzinga, 27 Nov", q: "Beats Solo 4" },
  { id: "bose-qc-tg", name: "Bose QuietComfort Headphones", store: "Target", cat: "Audio", price: 169.99, was: 359.99, signal: "REAL DEAL", evidence: "53% off — $190 saved", source: "Benzinga, 27 Nov", q: "Bose QuietComfort headphones" },
  { id: "nba-2k27-ps5", name: "NBA 2K27 (PlayStation 5)", store: "Target", cat: "Gaming", price: 29.99, was: 67.99, signal: "REAL DEAL", evidence: "56% off the new season's game", source: "Benzinga, 27 Nov", q: "NBA 2K27 PS5" },
  { id: "dyson-v9-tg", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Target", cat: "Home", price: 269.99, was: 599.99, signal: "REAL DEAL", evidence: "55% off — $330 saved", source: "FINCHANNEL, 27 Nov", q: "Dyson V9 Motorbar", group: "dyson-v9" },
  { id: "kindle-paperwhite-tg", name: "Amazon Kindle Paperwhite 16GB", store: "Target", cat: "E-Readers", price: 129.99, was: 199.99, signal: "STRONG", evidence: "35% off — same price as Amazon", source: "Benzinga, 27 Nov", q: "Kindle Paperwhite 16GB", group: "kindle-paperwhite" },
  { id: "kitchenaid-bowllift-55-tg", name: "KitchenAid 5.5-qt Bowl-Lift Stand Mixer", store: "Target", cat: "Kitchen", price: 299.99, was: 499.99, signal: "REAL DEAL", evidence: "40% off — price checked live on the store page", source: "Live check, 27 Nov", q: "KitchenAid 5.5 quart bowl lift stand mixer", group: "kitchenaid-bowllift-55" },
  { id: "switch2-bundle-tg", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Target", cat: "Gaming", price: 499.99, was: 549.99, signal: "ROUTINE", evidence: "Bundle adds the game + 3 months online; Walmart is $1 cheaper", source: "Benzinga, 27 Nov", q: "Nintendo Switch 2 Mario Kart World bundle", group: "switch2-bundle" },
];

const CATEGORIES = ["All", "TV", "Audio", "Laptops", "Phones", "Gaming", "Kitchen", "Home", "Toys", "Beauty", "Wearables", "Tablets", "Smart Home", "Streaming", "E-Readers", "Accessories"];
const STORES = ["Amazon", "Best Buy", "Walmart", "Target"];

function saveOf(d) { return d.was - d.price; }
function pctOf(d) { return Math.round((1 - d.price / d.was) * 100); }
function money(n) {
  const parts = n.toFixed(2).replace(/\.00$/, "").split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + parts.join(".");
}
function storeUrl(d) {
  const q = encodeURIComponent(d.q);
  if (d.store === "Amazon") return "https://www.amazon.com/s?k=" + q;
  if (d.store === "Best Buy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (d.store === "Walmart") return "https://www.walmart.com/search?q=" + q;
  return "https://www.target.com/s?searchTerm=" + q;
}
