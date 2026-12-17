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
    description: "A veterinary service and request site. No live demo is listed.",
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
