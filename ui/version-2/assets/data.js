/* Project data — all copy and images come from generatedesign.com.
   To add a project: copy one object, give it a unique slug, and add its image URLs.
   In WordPress this maps to a "Project" custom post type + a "Discipline" taxonomy. */
const IMG = "https://generatedesign.com/wp-content/uploads/";

const PROJECTS = [
  {
    slug: "sunkist",
    highlights: [["Real fruit", "No added sugar, colours or flavours"], ["At a glance", "Coloured seal accents identify each flavour"], ["Lunchbox-ready", "Packs sized for school and on the go"]],
    title: "Sunkist Cransations",
    client: "Sunkist®",
    industry: "Food & snacks",
    disciplines: ["Packaging"],
    services: ["Packaging design", "Food photography art direction"],
    thumb: IMG + "2020/02/Sunkist-featured_thumb.jpg",
    gallery: [IMG + "2020/02/Sunkist-featured_1.jpg"],
    summary: "Clean snack-pack packaging that lets the real fruit do the talking.",
    challenge: "Following the success of Sunkist® Trail Mix™, the snack line launched Cransations: real-fruit snack packs for lunchboxes and backpacks, never fried or baked, with no added sugar, colours or flavours. The packaging had to say “simple and honest” at a glance.",
    approach: "We kept the pack clean and uncluttered, then added coloured accents around the seal so shoppers can find their flavour instantly. Professional food photography shows exactly what's inside.",
    result: "A shelf-ready family of packs that reads as fresh and natural, with flavours that are easy to tell apart from across the aisle."
  },
  {
    slug: "storr",
    year: "",
    highlights: [["2-in-1", "A showroom and a working office"], ["End to end", "Brand present through the whole visitor tour"], ["Tight budget", "Still delivered high-impact graphics"]],
    title: "Storr Showroom",
    client: "Storr Office Environments",
    industry: "Commercial interiors",
    disciplines: ["Environmental"],
    services: ["Environmental graphics", "Space branding", "Wayfinding"],
    thumb: IMG + "2020/02/Storr-featured_thumb.jpg",
    gallery: [IMG + "2020/02/Storr-featured_1.jpg", IMG + "2020/02/Storr-featured_2.jpg", IMG + "2020/02/Storr-featured_3.jpg"],
    summary: "Environmental graphics for a space that is both a showroom and a working office.",
    challenge: "Storr's headquarters has to work twice over: as a showroom that sells their products and as a day-to-day office for their team. The graphics had to make the most of the space and prove what Storr can do.",
    approach: "We designed environmental graphics that keep the Storr brand clear from the first step of a visitor's tour to the last, while creating a comfortable, on-brand place for employees to work.",
    result: "A renovated showroom where the space itself becomes the sales pitch.",
    quote: { text: "They are responsive, professional, patient, and, most importantly, incredibly creative.", name: "Vicki Hartley", role: "Marketing Manager, Storr Office" }
  },
  {
    slug: "happy-healthy",
    highlights: [["Walmart & Costco", "Launched with major U.S. grocers"], ["24-count", "Case pack the client asked for next"], ["Within months", "From launch to the follow-up project"]],
    title: "Happy Healthy",
    client: "Happy Healthy",
    industry: "Frozen foods",
    disciplines: ["Packaging"],
    services: ["Packaging design", "Product line system", "Case packaging"],
    thumb: IMG + "2020/02/Happy-featured_thumb.jpg",
    gallery: [IMG + "2020/02/Happy-featured_1.jpg", IMG + "2020/02/Happy-featured_2.jpg", IMG + "2020/02/Happy-featured_3.jpg", IMG + "2020/02/Happy-featured_4.jpg", IMG + "2020/02/Happy-featured_5.jpg"],
    summary: "Making frozen smoothies and overnight oats impossible to walk past.",
    challenge: "Happy Healthy makes frozen, well-balanced smoothies for busy people, in flavours you can switch up every day. Their overnight oats had a harder problem: inside, they simply look like oatmeal.",
    approach: "We built a bright, flavour-led packaging system where the exterior carries the appeal, bringing the fruit and spice flavours forward so shoppers in the freezer aisle reach for them.",
    result: "The line launched at Walmart, Costco and other U.S. grocers and was well received. Within months the client came back for a 24-count case package for bulk buyers."
  },
  {
    slug: "john-deere-gator",
    title: "Gator vs. Evolution",
    client: "John Deere",
    industry: "Equipment & vehicles",
    disciplines: ["Print"],
    services: ["Brochure design", "Copy concept", "Photography direction"],
    thumb: IMG + "2020/02/Gator-featured_thumb.jpg",
    gallery: [IMG + "2020/02/Gator-featured_1.jpg", IMG + "2020/02/Gator-featured_2.jpg"],
    summary: "A consumer brochure that tells the Gator's story as an evolution.",
    challenge: "John Deere needed a consumer piece introducing the new Gator line and its accessories, one that showed the vehicle had evolved far beyond pure utility while staying true to the brand's integrity, quality, commitment and innovation.",
    approach: "We built the brochure around a parallel with natural evolution, using gritty typography and dynamic professional photography to make it both engaging and informative.",
    result: "An on-brand brochure that tells a story instead of listing features."
  },
  {
    slug: "invisalign-go",
    highlights: [["~75%", "Of cases fall within a general dentist's scope"], ["Dentists", "The audience the site speaks to"], ["Digital", "Treatment planning at the heart of the story"]],
    title: "Invisalign Go",
    client: "Invisalign",
    industry: "Dental & healthcare",
    disciplines: ["Web"],
    services: ["Website design", "Website development", "UX"],
    thumb: IMG + "2020/02/Invisalign-featured_thumb.jpg",
    gallery: [IMG + "2020/02/Invisalign-featured_1.jpg"],
    summary: "A website that brings clear-aligner treatment to general dentists.",
    challenge: "Invisalign Go lets general dentists offer clear-aligner treatment. Around 75% of cases fall within what a general practitioner can treat, so patients can get it from a dentist they already trust.",
    approach: "We designed the site to explain the opportunity clearly to dentists and show how the digital technology behind Invisalign Go supports more holistic treatment.",
    result: "A clear, credible web presence for a new way of delivering orthodontic care."
  },
  {
    slug: "methodsense",
    title: "MethodSense",
    client: "MethodSense",
    industry: "Life sciences consulting",
    disciplines: ["Branding"],
    services: ["Logo design", "Brand identity"],
    thumb: IMG + "2020/02/Methodsense-featured_thumb.jpg",
    gallery: [IMG + "2020/08/MethodSense_logo.jpg"],
    summary: "A mark for organised complexity in a world of information overload.",
    challenge: "MethodSense helps medical device, biotech and pharmaceutical companies in the US and Europe with quality, regulatory and technology solutions. Their logo had to express that mission to a demanding scientific audience.",
    approach: "We designed a mark built on organised complexity, signalling efficiency, attention to detail and regulatory compliance, with a distinctive layout that makes it memorable.",
    result: "An identity that looks as precise as the work behind it."
  },
  {
    slug: "team-drea",
    highlights: [["2015", "Foundation started by Andrea Peet"], ["2020", "Website designed and launched"], ["ALS", "Research the site raises money for"]],
    title: "Team Drea Foundation",
    client: "Team Drea Foundation",
    industry: "Non-profit",
    disciplines: ["Web"],
    year: "2020",
    services: ["Website design", "Website development"],
    thumb: "",
    colors: ["#2a6fdb", "#0d2c5e"],
    gallery: [],
    link: "https://www.teamdrea.org/",
    summary: "A website built to raise awareness and donations for ALS research.",
    challenge: "Andrea Peet founded Team Drea in 2015 to fund research into ALS. The foundation needed a website that could tell her story and turn visitors into supporters.",
    approach: "In 2020 we designed and built a site focused on awareness and on making it simple to donate.",
    result: "A home for the foundation's mission and fundraising, live at teamdrea.org."
  }
];

/* Full catalogue from generatedesign.com/portfolio-item-sitemap.xml (titles from the live site where shown, otherwise from the project URL) */
PROJECTS.push(...[
 {
  "slug": "earwood-dentistry",
  "title": "Earwood Dentistry Logo",
  "client": "Earwood Dentistry",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos6.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/earwood-dentistry/"
 },
 {
  "slug": "eagle-home-construction",
  "title": "Eagle Home Construction Logo",
  "client": "Eagle Home Construction",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos7.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/eagle-home-construction/"
 },
 {
  "slug": "dogwood-dental",
  "title": "Dogwood Dental Logo",
  "client": "Dogwood Dental",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos9.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/dogwood-dental/"
 },
 {
  "slug": "down-range-surgical-supplies",
  "title": "Down Range Surgical Supplies Logo",
  "client": "Down Range Surgical Supplies",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos8.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/down-range-surgical-supplies/"
 },
 {
  "slug": "cape-fear",
  "title": "Cape Fear Logo",
  "client": "Cape Fear",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos10.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/cape-fear/"
 },
 {
  "slug": "bugle-boy-farm",
  "title": "Bugle Boy Farm Logo",
  "client": "Bugle Boy Farm",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos11.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/bugle-boy-farm/"
 },
 {
  "slug": "bronco-tacos",
  "title": "Bronco Tacos Logo",
  "client": "Bronco Tacos",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos12.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/bronco-tacos/"
 },
 {
  "slug": "arq-realty",
  "title": "ARQ Realty Logo",
  "client": "ARQ Realty",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/12/Logos13.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/arq-realty/"
 },
 {
  "slug": "shake-n-flake",
  "title": "Shake n’ Flake",
  "client": "Shake n’ Flake",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/10/02.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/shake-n-flake/"
 },
 {
  "slug": "crown-cuts",
  "title": "Crown Cuts",
  "client": "Crown Cuts",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2025/10/04.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/crown-cuts/"
 },
 {
  "slug": "serenity-heating-cooling",
  "title": "Serenity Heating & Cooling Brand Identity",
  "client": "Serenity Heating & Cooling",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Serenity_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/serenity-heating-cooling/"
 },
 {
  "slug": "rts-claims",
  "title": "RTS Claims Brand Identity",
  "client": "RTS Claims",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/RTS-Claims_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/rts-claims/"
 },
 {
  "slug": "bee-groomed",
  "title": "Bee Groomed Brand Identity",
  "client": "Bee Groomed",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Bee-Groomed_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/bee-groomed/"
 },
 {
  "slug": "luminlogic",
  "title": "LuminLogic Software Brand Identity",
  "client": "LuminLogic",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Lumin-Logic_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/luminlogic/"
 },
 {
  "slug": "mark-christopher-salon",
  "title": "Mark Christopher Salon Brand Identity",
  "client": "Mark Christopher Salon",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Mark-Christopher_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/mark-christopher-salon/"
 },
 {
  "slug": "hatteras-investment-partners",
  "title": "Hatteras Investment Partners Brand Identity",
  "client": "Hatteras Investment Partners",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Hatteras_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/hatteras-investment-partners/"
 },
 {
  "slug": "john-deere-brand-guide",
  "title": "John Deere Brand Guide",
  "client": "John Deere",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/John_Deere_brand_guide_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/john-deere-brand-guide/"
 },
 {
  "slug": "kapalua-bay",
  "title": "Kapalua Bay Logo",
  "client": "Kapalua Bay",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_KB_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/kapalua-bay/"
 },
 {
  "slug": "irregardless-cafe",
  "title": "Irregardless Cafe Logo",
  "client": "Irregardless Cafe",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_irregardless_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/irregardless-cafe/"
 },
 {
  "slug": "pendleton-financial",
  "title": "Pendleton Financial Logo",
  "client": "Pendleton Financial",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_PF_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/pendleton-financial/"
 },
 {
  "slug": "ravenscroft",
  "title": "Ravenscroft Logo",
  "client": "Ravenscroft",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_Ravenscroft_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/ravenscroft/"
 },
 {
  "slug": "ravenscroft-2",
  "title": "Ravenscroft Logo (Alternate)",
  "client": "Ravenscroft",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_lstar_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/ravenscroft-2/"
 },
 {
  "slug": "kriya",
  "title": "Kriya Logo",
  "client": "Kriya",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/GDW_LOGO_Kriya.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/kriya/"
 },
 {
  "slug": "wish",
  "title": "Wish Logo",
  "client": "Wish",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos__wish_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/wish/"
 },
 {
  "slug": "intentional-vagabond",
  "title": "Intentional Vagabond Logo",
  "client": "Intentional Vagabond",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_IV_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/intentional-vagabond/"
 },
 {
  "slug": "springer-ponds-logo",
  "title": "Springer Ponds Logo",
  "client": "Springer Ponds",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/08/Logo_SP.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/springer-ponds-logo/"
 },
 {
  "slug": "smooth-joe-coffee-logo",
  "title": "Smooth Joe Coffee Logo",
  "client": "Smooth Joe Coffee",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/08/Logos_SJ.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/smooth-joe-coffee-logo/"
 },
 {
  "slug": "arcadia",
  "title": "Arcadia Logo",
  "client": "Arcadia",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Arcadia_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/arcadia/"
 },
 {
  "slug": "studio-pilates",
  "title": "Studio Pilates Logo",
  "client": "Studio Pilates",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Studio_Pilates_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/studio-pilates/"
 },
 {
  "slug": "blue-soul-maui",
  "title": "Blue Soul Maui Logo",
  "client": "Blue Soul Maui",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Blue-Soul-Maui_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/blue-soul-maui/"
 },
 {
  "slug": "serenity-heating-cooling-2",
  "title": "Serenity Heating & Cooling Logo",
  "client": "Serenity Heating & Cooling",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Serenity_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/serenity-heating-cooling-2/"
 },
 {
  "slug": "progressive-plumbing-heating-air",
  "title": "Progressive Plumbing, Heating & Air Logo",
  "client": "Progressive Plumbing, Heating & Air",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Progressive_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/progressive-plumbing-heating-air/"
 },
 {
  "slug": "meraki-salon",
  "title": "Meraki Salon Logo",
  "client": "Meraki Salon",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Meraki_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/meraki-salon/"
 },
 {
  "slug": "il-palio",
  "title": "Il Palio Logo",
  "client": "Il Palio",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Il-Palio_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/il-palio/"
 },
 {
  "slug": "savoy-travel-logo",
  "title": "Savoy Travel Logo",
  "client": "Savoy Travel",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Savoy_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/savoy-travel-logo/"
 },
 {
  "slug": "knowledge-reactor-logo",
  "title": "Knowledge Reactor Logo",
  "client": "Knowledge Reactor",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/08/Logos_KR.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/knowledge-reactor-logo/"
 },
 {
  "slug": "happy-healthy-oatmeal",
  "title": "Happy Healthy Overnight Oats",
  "client": "Happy Healthy",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Happy-Healthy_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/happy-healthy-oatmeal/"
 },
 {
  "slug": "sunkist-fruit",
  "title": "Sunkist Fruit Packaging",
  "client": "Sunkist®",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Sunkist_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/sunkist-fruit/"
 },
 {
  "slug": "apex-food-co-piaz",
  "title": "Piaz Packaging",
  "client": "Apex Food Co.",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Piaz_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/apex-food-co-piaz/"
 },
 {
  "slug": "apex-food-co-zukti",
  "title": "Zukti Packaging",
  "client": "Apex Food Co.",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Zukti_thumb2-1.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/apex-food-co-zukti/"
 },
 {
  "slug": "hatteras-investment-partners-brochures",
  "title": "Hatteras Investment Partners Brochures",
  "client": "Hatteras Investment Partners",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Hatteras_print_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/hatteras-investment-partners-brochures/"
 },
 {
  "slug": "medphoto-manager",
  "title": "MedPhoto Manager Brand Identity",
  "client": "MedPhoto Manager",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/MedPhoto_thumb.jpg",
  "gallery": [],
  "summary": "Clean, professional business cards for a HIPAA-compliant photo archiving service, carrying the brand's purple accents.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/medphoto-manager/"
 },
 {
  "slug": "visit-nc-concierge",
  "title": "Visit NC Concierge Brand Identity",
  "client": "Visit NC Concierge",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Visit-NC_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/visit-nc-concierge/"
 },
 {
  "slug": "dry-climate-solutions-2",
  "title": "Dry Climate Solutions Brand Identity",
  "client": "Dry Climate Solutions",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Dry-Climate_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/dry-climate-solutions-2/"
 },
 {
  "slug": "termir",
  "title": "Termir Brand Identity",
  "client": "Termir",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Termir_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/termir/"
 },
 {
  "slug": "batca",
  "title": "Batca Logo",
  "client": "Batca",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Batcha_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/batca/"
 },
 {
  "slug": "deere-co-mercantile",
  "title": "Deere & Co. Mercantile Logo",
  "client": "John Deere",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Deere-Co_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/deere-co-mercantile/"
 },
 {
  "slug": "la-capilla",
  "title": "La Capilla Logo",
  "client": "La Capilla",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/La-Capilla_logo_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/la-capilla/"
 },
 {
  "slug": "synchrogistics",
  "title": "Synchrogistics Logo",
  "client": "Synchrogistics",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_thumbs_Synchro.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/synchrogistics/"
 },
 {
  "slug": "capitol-financial-solutions",
  "title": "Capitol Financial Solutions Logo",
  "client": "Capitol Financial Solutions",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_CFS_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/capitol-financial-solutions/"
 },
 {
  "slug": "thinktech-advisors",
  "title": "ThinkTech Advisors Logo",
  "client": "ThinkTech Advisors",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2022/01/Logos_ThinkTek_thumbs.png",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/thinktech-advisors/"
 },
 {
  "slug": "methodsense-identity",
  "title": "MethodSense Brand Identity",
  "client": "MethodSense",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Methodsense_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/methodsense/"
 },
 {
  "slug": "apex-food-company",
  "title": "Apex Food Company Digital Ads",
  "client": "Apex Food Company",
  "disciplines": [
   "Digital Ads"
  ],
  "services": [
   "Digital & social ads"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Apex_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/apex-food-company/"
 },
 {
  "slug": "align-technology",
  "title": "Align Technology “Day in the Life”",
  "client": "Align Technology",
  "disciplines": [
   "Digital Ads"
  ],
  "services": [
   "Digital & social ads"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/align_thumb.jpg",
  "gallery": [],
  "summary": "A series of illustrated digital cards Align's HR team shares on LinkedIn to show candidates the company culture.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/align-technology/"
 },
 {
  "slug": "john-deere",
  "title": "John Deere Dealer Campaign",
  "client": "John Deere",
  "disciplines": [
   "Digital Ads"
  ],
  "services": [
   "Digital & social ads"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/johndeere_thumb.jpg",
  "gallery": [],
  "summary": "Digital artwork cards for John Deere's annual season campaign, shown on dealership screens across the U.S. and Canada.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/john-deere/"
 },
 {
  "slug": "lipiflow",
  "title": "LipiFlow Digital Ads",
  "client": "LipiFlow",
  "disciplines": [
   "Digital Ads"
  ],
  "services": [
   "Digital & social ads"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/lipiflow_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/lipiflow/"
 },
 {
  "slug": "revian",
  "title": "Revian Digital Ads",
  "client": "Revian",
  "disciplines": [
   "Digital Ads"
  ],
  "services": [
   "Digital & social ads"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/revian_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/revian/"
 },
 {
  "slug": "john-deere-activity-book",
  "title": "John Deere Activity Book",
  "client": "John Deere",
  "disciplines": [
   "Illustration"
  ],
  "services": [
   "Illustration",
   "Graphic design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/JD-Activity-Book_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/john-deere-activity-book/"
 },
 {
  "slug": "texas-am",
  "title": "Texas A&M Brand Report",
  "client": "Texas A&M",
  "disciplines": [
   "Illustration"
  ],
  "services": [
   "Illustration",
   "Graphic design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Texas-AM_thumb.jpg",
  "gallery": [],
  "summary": "A 100-page report for the university, its alumni and state legislators that identified branding problems and proposed fixes.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/texas-am/"
 },
 {
  "slug": "john-deere-hand-tools",
  "title": "John Deere Hand Tools",
  "client": "John Deere",
  "disciplines": [
   "Illustration"
  ],
  "services": [
   "Illustration",
   "Graphic design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/JD-Hand-Tools_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/john-deere-hand-tools/"
 },
 {
  "slug": "vockets",
  "title": "Vockets",
  "client": "Vockets",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Vockets_thumb.jpg",
  "gallery": [],
  "summary": "Product sketches printed on the packaging that show how Vockets' hidden pockets carry a wallet or phone.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/vockets/"
 },
 {
  "slug": "trilliant",
  "title": "Triliant Experience Room",
  "client": "Triliant",
  "disciplines": [
   "Environmental"
  ],
  "services": [
   "Environmental graphics"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Trilliant_thumb.jpg",
  "gallery": [],
  "summary": "A futuristic Experience Room and branded collaboration spaces for a client that hosts legislators and dignitaries.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/trilliant/"
 },
 {
  "slug": "hasentree",
  "title": "Hasentree Sales Center",
  "client": "Hasentree",
  "disciplines": [
   "Environmental"
  ],
  "services": [
   "Environmental graphics"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Hasentree_thumb.jpg",
  "gallery": [],
  "summary": "A sales center whose wall displays, staged props and messaging show visitors the community's amenities and golf course.",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/hasentree/"
 },
 {
  "slug": "soleil-center",
  "title": "Soleil Center",
  "client": "Soleil Center",
  "disciplines": [
   "Environmental"
  ],
  "services": [
   "Environmental graphics"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Soleil-Center_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/soleil-center/"
 },
 {
  "slug": "deere-co-mercantile-hangtag",
  "title": "Deere & Co. Mercantile Hangtag",
  "client": "John Deere",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/John-Deere-Mercantile_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/deere-co-mercantile-hangtag/"
 },
 {
  "slug": "cree-media-kit-packaging",
  "title": "Cree Media Kit Packaging",
  "client": "Cree",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Cree_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/cree-media-kit-packaging/"
 },
 {
  "slug": "krispy-kreme",
  "title": "Krispy Kreme Packaging",
  "client": "Krispy Kreme",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Krispy-Kreme_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/krispy-kreme/"
 },
 {
  "slug": "quantified-nutrition",
  "title": "Quantified Nutrition Packaging",
  "client": "Quantified Nutrition",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Q-fuel_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/quantified-nutrition/"
 },
 {
  "slug": "cree-media-kit-packaging-2",
  "title": "Cree Media Kit Packaging II",
  "client": "Cree",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Cree2_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/cree-media-kit-packaging-2/"
 },
 {
  "slug": "stewart-engineers-sample-packaging",
  "title": "Stewart Engineers Sample Packaging",
  "client": "Stewart Engineers",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Acuracoat_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/stewart-engineers-sample-packaging/"
 },
 {
  "slug": "happy-healthy-smoothie",
  "title": "Happy Healthy Smoothie Packaging",
  "client": "Happy Healthy",
  "disciplines": [
   "Packaging"
  ],
  "services": [
   "Packaging design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/08/Happy-Healthy2_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/happy-healthy-smoothie/"
 },
 {
  "slug": "agohra-app",
  "title": "Agohra App",
  "client": "Agohra",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Agohra_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/agohra-app/"
 },
 {
  "slug": "vote-tracker-app",
  "title": "Vote Tracker App",
  "client": "Vote Tracker",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/VoteTracker_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/vote-tracker-app/"
 },
 {
  "slug": "my-trending-coach-app",
  "title": "My Trending Coach App",
  "client": "My Trending Coach",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/My-Trending-Coach_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/my-trending-coach-app/"
 },
 {
  "slug": "collection-x-app",
  "title": "Collection X App",
  "client": "Collection X",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Collection-X_app_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/collection-x-app/"
 },
 {
  "slug": "my-gameday-app",
  "title": "My Gameday App",
  "client": "My Gameday",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/My-Gameday_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/my-gameday-app/"
 },
 {
  "slug": "purveyour-app",
  "title": "Purveyor App",
  "client": "Purveyor",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Purveyor_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/purveyour-app/"
 },
 {
  "slug": "opinionated-app",
  "title": "Opinionated App",
  "client": "Opinionated",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Opinionated_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/opinionated-app/"
 },
 {
  "slug": "boxcore-app",
  "title": "Boxcore App",
  "client": "Boxcore",
  "disciplines": [
   "Apps"
  ],
  "services": [
   "App design",
   "UI design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Boxcore_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/boxcore-app/"
 },
 {
  "slug": "farragut-brand-guide",
  "title": "Farragut Brand Guide",
  "client": "Farragut",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Farragut_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/farragut-brand-guide/"
 },
 {
  "slug": "trilliant-brand-guide",
  "title": "Triliant Brand Guide",
  "client": "Triliant",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Trilliant_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/trilliant-brand-guide/"
 },
 {
  "slug": "hatteras-investment-partners-brand-guide",
  "title": "Hatteras Investment Partners Brand Guide",
  "client": "Hatteras Investment Partners",
  "disciplines": [
   "Branding"
  ],
  "services": [
   "Logo design",
   "Brand identity"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Hatteras_brand_guide_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/hatteras-investment-partners-brand-guide/"
 },
 {
  "slug": "invisalign-go-brochure",
  "title": "Invisalign Go Brochure",
  "client": "Invisalign",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Invisalign_print_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/invisalign-go-brochure/"
 },
 {
  "slug": "arist-software-brochure",
  "title": "Arist Software Brochure",
  "client": "Arist Software",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Farragut_print_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/arist-software-brochure/"
 },
 {
  "slug": "astroturf-brochure",
  "title": "AstroTurf Brochure",
  "client": "AstroTurf",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/AstroTurf_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/astroturf-brochure/"
 },
 {
  "slug": "nc-state-center-for-comparative-medicines-brochure",
  "title": "NC State Center for Comparative Medicine Brochure",
  "client": "NC State University",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/NC-State-Vet_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/nc-state-center-for-comparative-medicines-brochure/"
 },
 {
  "slug": "john-deere-gator-mailer-brochure",
  "title": "John Deere Gator Mailer",
  "client": "John Deere",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/John-Deere-Gator_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/john-deere-gator-mailer-brochure/"
 },
 {
  "slug": "hasentree-living-newsletter",
  "title": "Hasentree Living Newsletter",
  "client": "Hasentree",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Hasentree-Living_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/hasentree-living-newsletter/"
 },
 {
  "slug": "lipiflow-brochure",
  "title": "LipiFlow Brochure",
  "client": "LipiFlow",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/LipiFlow_print_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/lipiflow-brochure/"
 },
 {
  "slug": "stewart-engineers-brochure",
  "title": "Stewart Engineers Brochure",
  "client": "Stewart Engineers",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Stewart-Engineers_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/stewart-engineers-brochure/"
 },
 {
  "slug": "era-real-estate-brochure",
  "title": "ERA Real Estate Brochure",
  "client": "ERA Real Estate",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/ERA-Real-Estate_thumbs.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/era-real-estate-brochure/"
 },
 {
  "slug": "cary-academy-magazine",
  "title": "Cary Academy Magazine",
  "client": "Cary Academy",
  "disciplines": [
   "Print"
  ],
  "services": [
   "Print design"
  ],
  "thumb": "https://generatedesign.com/wp-content/uploads/2020/09/Cary-Academy_thumb.jpg",
  "gallery": [],
  "summary": "",
  "lite": true,
  "source": "https://generatedesign.com/portfolio-item/cary-academy-magazine/"
 }
]);

const DISCIPLINES = ["Branding", "Packaging", "Print", "Web", "Environmental", "Digital Ads", "Illustration", "Apps"];

const CLIENTS = ["John Deere", "Sunkist", "Invisalign", "Storr Office Environments", "CAPTRUST", "Wyrick Robbins", "SIG", "Premiere Homes", "MethodSense", "Happy Healthy", "Oilfy", "Team Drea Foundation", "Jelic Center", "Krispy Kreme", "Cree", "Align Technology", "Texas A&M", "NC State University", "AstroTurf", "Hatteras Investment Partners", "Cary Academy", "ERA Real Estate"];

/* Testimonials — exact wording from generatedesign.com */
const QUOTES = [
  { text: "Paul and the team at Generate Design are truly a great one stop shop for all your digital, branding and creative needs.", name: "Alex McIntosh", role: "VP of Sales & Business Development, SIG" },
  { text: "We needed creative solutions to challenging brand hurdles.", name: "John Appleby", role: "Managing Director, CAPTRUST" },
  { text: "They are responsive, professional, patient, and, most importantly, incredibly creative.", name: "Vicki Hartley", role: "Marketing Manager, Storr Office" },
  { text: "If you are considering a marketing plan or even just a new web site, you need to start with Generate Design.", name: "Dr. Jeffrey Jelic", role: "Jelic Center for Functional Aesthetic & Maxillofacial Surgery" },
  { text: "I am very impressed with their professionalism, creativity, and timeliness.", name: "Wendy Waring", role: "Director of Marketing, Premiere Homes Inc." },
  { text: "They built a beautiful user friendly website within our budget.", name: "Micha Hamilton", role: "Owner, Oilfy" },
  { text: "Once again the Generate Design team has come through for me!", name: "David Burkhardt", role: "Client Service Director, Wyrick Robbins" }
];

const RECOGNITION = ["GDUSA", "Logo Lounge", "AIGA", "Google Partners", "UpCity", "Expertise.com", "Make-A-Wish ENC partner"];

const CONTACT = {
  address: "8311 Six Forks Rd., Suite 201, Raleigh, NC 27615",
  phone: "919-845-6310",
  main: "https://generatedesign.com/",
  form: "https://generatedesign.com/contact-generate-design/"
};
