export const featured = [
  {
    id: "rafed", marker: "01", name: "Rafed", kind: "Mobile configuration", art: "mobile",
    summary: "Configuration for Cordova apps on Android and iOS, including Firebase setup.",
    stack: ["Cordova", "Android", "iOS", "Firebase"],
    contribution: "I worked on the platform-specific configuration for the Android and iOS Cordova applications and their Firebase setup.",
    decision: "The shared app and the native platform configurations serve different purposes. Keeping the Android and iOS settings distinct makes it easier to check each build against the correct Firebase project.",
    links: [{ label: "Rafed product information", href: "https://www.rafed-system.org/التطبيقات-وتطوير-المستقبل/" }],
  },
  {
    id: "octopuspro", marker: "02", name: "OctopusPro", kind: "Backend migration", art: "migration",
    summary: "Moving booking APIs from Zend to Laravel a workflow at a time.",
    stack: ["PHP", "Zend", "Laravel", "REST APIs"],
    contribution: "I compared booking endpoints in Zend with their Laravel equivalents, moved frontend calls where equivalent endpoints already existed, and migrated missing functionality.",
    decision: "Switch only the endpoints that are ready. The rest of the booking flow can stay on Zend while the Laravel equivalents are implemented and checked.",
    links: [{ label: "Public booking documentation", href: "https://help.octopuspro.com/create-new-booking/" }],
  },
  {
    id: "powerfull", marker: "03", name: "Powerfull", kind: "Rental platform & website", art: "rental",
    summary: "Power bank rentals in Egypt: a mobile app backed by Laravel, plus a marketing website.",
    stack: ["Laravel", "Ionic Vue", "Cordova", "Maps", "QR"],
    contribution: "I worked on the Laravel API and Ionic Vue app, including phone OTP, a map of participating locations, QR scanning, and push notifications. The related marketing website introduces the service and directs visitors to the right mobile app store.",
    decision: "Put device-specific interactions such as the camera in the mobile app, while letting the same Laravel API support the iOS and Android clients.",
    links: [{ label: "Marketing website case on Mostaql", href: "https://mostaql.com/portfolio/2428508-powerfull-website" }],
  },
];

const mostaql = "https://mostaql.com/portfolio/";
const upwork = "https://www.upwork.com/freelancers/abdullahawwas?viewMode=1";
const listing = (href, label = "View on Mostaql") => [{ label, href }];

export const additional = [
  { id: "vivamix", name: "Vivamix", kind: "Digital commerce", source: "Mostaql",
    description: "A Laravel Blade site for game cards and coupons, with account sign-in, SMS, and payments.",
    links: listing(mostaql + "2428513-vivamix-website") },
  { id: "wadimall", name: "WadiMall", kind: "E-commerce", source: "Mostaql",
    description: "I contributed to a WordPress dropshipping storefront that imports products from Taager.",
    links: listing(mostaql + "2149587-موقع-wadimall") },
  { id: "wazone", name: "Wazone", kind: "Messaging platform", source: "Mostaql",
    description: "A responsive Arabic and English WhatsApp messaging platform with right-to-left and left-to-right layouts, Salla webhooks, and API pages.",
    links: listing(mostaql + "1162503-منصة-وازون-لارسال-رسائل-الواتساب") },
  { id: "little-pet", name: "Little Pet", kind: "Service site", source: "Mostaql",
    description: "A veterinary service and request site built with shared PHP templates.",
    links: listing(mostaql + "1023990-little-pet") },
  { id: "axis-food", name: "Axis Food", kind: "Product catalog", source: "Mostaql",
    description: "A custom WordPress catalog that lets visitors browse food products without an online checkout.",
    links: listing(mostaql + "1022785-موقع-أكسيس-فود") },
  { id: "vehicle-renting-system", name: "Vehicle Renting System", kind: "Rental software", source: "Upwork",
    description: "A vehicle rental system built with Laravel, Vue, TypeScript, and MySQL.",
    links: listing(upwork, "View Upwork portfolio") },
  { id: "real-estate-broker", name: "Arabic Real Estate Broker Platform", kind: "Real estate", source: "Upwork",
    description: "An Arabic-language platform for real estate brokers, built with PHP, Laravel, and MySQL.",
    links: listing(upwork, "View Upwork portfolio") },
];

const examples = [
  ["blog", "Blog editor", "Vue · Laravel", "luftborn",
    "A small publishing exercise with a post list, reader and editing forms.",
    "The list shows a short preview and author. Opening a post loads its full text by ID. The editor uses the same record to prefill the title and body.",
    "The new post screen asks signed-out visitors to log in. The category section is unfinished. These local frontend captures use simulated API responses and original replacement artwork."],
  ["images", "Image resizing API", "Express · Sharp", "Image-Proccessing-API",
    "An API exercise that turns one source image into reusable thumbnails.",
    "The conversion route accepts a filename, width and height. Sharp resizes the source and encodes a PNG on the first request.",
    "The output name includes both dimensions and the original filename. Repeating the same request reads that thumbnail from disk. The example below is a real 480 × 288 response from a local run with original artwork."],
  ["invoices", "Invoice management API", "Laravel · Sanctum", "IMS-API",
    "A demo API for businesses, clients, invoices and payment records.",
    "The first version of the API separates business and client records from invoices. A dedicated route returns a PDF for a selected invoice.",
    "Payment records have their own resource and webhook route. The distinction matters when a client needs a printable invoice and a separate payment history."],
  ["payments", "Order and payment API", "Laravel · PHP", "Payment-Managment-Api",
    "A test project that models order confirmation, cancellation and payment processing.",
    "A client creates an order and can issue a specific confirm or cancel request. Those actions have separate routes from a general order update.",
    "The API offers both a payment processing endpoint and a lookup for payments on one order. This lets a client inspect the order history independently of a processing request."],
  ["storefront", "Storefront API", "TypeScript · PostgreSQL", "StoreFront-API",
    "A backend exercise that connects a product catalog to customer orders.",
    "An order is created first. A separate request adds a product to that order by ID, so a basket can grow one line at a time.",
    "Dedicated queries return current, active or completed orders for a user. A separate users-with-orders query supports a broader view."],
];
additional.unshift(...examples.map(([id,name,kind,repo,description,flow,detail]) => ({
  id,name,kind,description,flow,detail,source:"Practice project",
  links:listing("https://github.com/AbdallaHawwas/" + repo, "Explore source"),
})));
additional.unshift({
  id:"daftar", name:"Daftar", kind:"React · TypeScript", source:"Business software",
  description:"An Arabic workspace for tracking stock, sales and cash across a business.",
  flow:"A shop owner can compare sales and collections, spot products running low, and open sales or purchase documents. The inventory view breaks quantities down by warehouse.",
  detail:"The right-to-left interface includes company switching, role-dependent dashboard figures, light and dark themes, and QR scanning for product lookup. The examples use a fictional stationery shop.",
}, {
  id:"amna", name:"AMNA Store", kind:"Next.js · Laravel · Filament", source:"Store in development",
  description:"An Arabic and English fashion storefront with a Laravel commerce API and a Filament back office.",
  flow:"A shopper chooses a variant and quantity. Checkout requests a quote for the items and shipping region, shows available delivery rates and updates the total before cash-on-delivery confirmation.",
  detail:"Laravel manages commerce and content in MySQL. In Filament, the team can compare paid sales and order trends, manage product variants and configure marketing and contact channels. The separate shopping bag demo below uses sample prices and runs entirely in your browser.",
});
export const archiveNotes = {
  vivamix:["A visitor signs in before buying digital goods. Game cards and coupons put the emphasis on choosing the right digital item, with no shipping step for a physical parcel.", "Blade renders the storefront. SMS and payment integration extend the experience beyond browsing the catalog."],
  wadimall:["Product information starts in Taager and is imported into a WordPress storefront. Customers can browse the imported selection in the shop.", "My contribution focused on a dropshipping site. The supplier catalog and customer-facing product pages play separate roles."],
  wazone:["The interface supports Arabic and English. Switching languages changes the reading direction as well as the labels used for messaging.", "On narrow screens the placement of actions and the alignment of text both matter, particularly when a phone number appears alongside Arabic text."],
  "little-pet":["The homepage introduces pet care and offers a route into services. Visitors can open the services menu to explore care and visit options.", "The public PHP version shares its navigation and footer across pages. Several secondary pages contain only that shared layout. The screenshots show the local version with original replacement illustrations."],
  "axis-food":["The site lets visitors explore a food range and compare products. The product page is the destination, with no basket or online payment step.", "The custom WordPress catalog centres on presenting the range. This is a browsing experience for visitors researching products."],
  "vehicle-renting-system":["A rental combines a vehicle choice with a time period. The interface needs to keep both visible as a customer moves from browsing to booking.", "The project spans a Vue and TypeScript frontend and a Laravel backend with MySQL. The illustration outlines the rental journey."],
  "real-estate-broker":["This platform is designed for Arabic-speaking real estate brokers. Property information combines right-to-left text with numeric details such as areas and prices.", "PHP and Laravel provide the application layer, with MySQL for the underlying records."],
};
export const catalog = [...featured,...additional];
