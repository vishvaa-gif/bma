export interface ServiceItem {
  id: string;
  brochureNumber: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  alt: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  features: string[];
  applications: string[];
}

export type ProjectCategory =
  | 'All Projects'
  | 'Auto Glow Signage'
  | 'LED Signage'
  | 'Directional & Reflective'
  | 'Wayfinding Signage'
  | 'Warehouse & Industrial'
  | 'Corporate Signage'
  | 'Hotel Signage'
  | 'Architectural & Interior'
  | 'Metal Signages'
  | 'Commercial Print & Display';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  subCategory: string;
  image: string;
  alt: string;
  description: string;
  finish: string;
  span?: 'wide' | 'tall' | 'standard';
  isReferenceSample?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Auto Glow Signage',
  'LED Signage',
  'Directional & Reflective',
  'Wayfinding Signage',
  'Warehouse & Industrial',
  'Corporate Signage',
  'Hotel Signage',
  'Architectural & Interior',
  'Metal Signages',
  'Commercial Print & Display',
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'auto-glow-signage',
    brochureNumber: '01',
    title: 'Auto Glow Signage',
    shortDescription:
      'Photoluminescent signs that stay clearly legible in daylight and glow in the dark, keeping exits and safety information visible when the lights go out.',
    fullDescription:
      'Photoluminescent signs that stay clearly legible in daylight and glow in the dark, keeping exits and safety information visible when the lights go out. Built for dependable emergency readability across commercial, hospitality, and industrial corridors.',
    image: '/assets/aistudio/IMG-20261028-WA0014_b261bf8b.jpg',
    alt: 'Glowing green Auto Glow photoluminescent emergency EXIT sign illuminated in the dark',
    category: 'Auto Glow Signage',
    features: [
      'Daylight visibility paired with bright night-time glow',
      'No external power required during outages',
      'Clear running-man pictograms and directional arrows',
      'Durable rigid board and photoluminescent film options',
    ],
    applications: [
      'Emergency exits and evacuation routes',
      'Stairwells and basement corridors',
      'Industrial facilities and warehouses',
      'Hotels, offices, and residential towers',
    ],
  },
  {
    id: 'led-signage',
    brochureNumber: '02',
    title: 'LED Signage',
    shortDescription:
      'Back-lit logos and dimensional letters that turn a brand mark into a feature wall, with a soft halo of light behind every edge.',
    fullDescription:
      'Back-lit logos and dimensional letters that turn a brand mark into a feature wall, with a soft halo of light behind every edge. From warm reception feature walls to illuminated room markers, our LED signage delivers crisp presence day and night.',
    image: '/assets/aistudio/file_0000000037548207b3e29ada03e7d22f_00e90f97.png',
    alt: 'WRITER backlit diamond emblem and dimensional letters mounted on a corporate reception wall',
    category: 'LED Signage',
    features: [
      'Back-lit halo and edge-illuminated dimensional letters',
      'Warm or cool LED colour temperatures to suit interiors',
      'Clean concealed wiring and precision wall mounting',
      'Custom exterior signage and illuminated nameboards',
    ],
    applications: [
      'Corporate reception walls and lobbies',
      'Hotel room numbering and corridor markers',
      'Illuminated nameboards and storefronts',
      'Custom exterior brand signage',
    ],
  },
  {
    id: 'directional-signage',
    brochureNumber: '03',
    title: 'Directional Signage',
    shortDescription:
      'Arrows and pictograms placed at decision points, so the way to facilities is understood at a glance.',
    fullDescription:
      'High-contrast directional plaques engineered for interior corridors and facility decision points. Combining clean arrows, crisp pictograms, and refined matte finishes so visitors find restrooms, departments, and exits effortlessly.',
    image: '/assets/aistudio/IMG-20261028-WA0016_b7785139.jpg',
    alt: 'Paired dark matte restroom directional plaques with raised brushed gold icons and arrows',
    category: 'Directional & Reflective',
    features: [
      'Raised metallic icons and directional arrows',
      'High-contrast matte backplates for instant readability',
      'Precision laser-cut edges and rounded corners',
      'Matched suites for corridors and washroom zones',
    ],
    applications: [
      'Commercial offices and lobbies',
      'Hotels, lounges, and banquet halls',
      'Hospitals, malls, and campuses',
      'Restroom and amenity direction points',
    ],
  },
  {
    id: 'reflective-signage',
    brochureNumber: '04',
    title: 'Reflective Signage',
    shortDescription:
      'High-contrast boards for roads, gates and driveways, designed to be read quickly by approaching vehicles.',
    fullDescription:
      'High-contrast reflective and regulatory boards built for outdoor gates, parking columns, driveways, and internal roads. Designed for instant comprehension by approaching drivers in daylight and low-light headlight conditions.',
    image: '/assets/aistudio/file_000000009bac820782c850f714f27c29_3eb15485.png',
    alt: 'High-contrast white and red NO ENTRY sign mounted on an outdoor concrete entrance column',
    category: 'Directional & Reflective',
    features: [
      'High-contrast red, white, and reflective visual cues',
      'Weather-resistant outdoor rigid substrates',
      'UV-stable inks suited for sun and rain exposure',
      'Flush column, wall, or post-mounted installation',
    ],
    applications: [
      'Entrance gates and security barriers',
      'Parking decks and basement ramps',
      'Speed limit and no-entry traffic notices',
      'Campus driveways and loading bays',
    ],
  },
  {
    id: 'wayfinding-signage',
    brochureNumber: '05',
    title: 'Wayfinding Signage',
    shortDescription:
      'Free-standing and wall-mounted systems that guide visitors between destinations, with clear typography and a finish matched to the surroundings.',
    fullDescription:
      'Free-standing and wall-mounted wayfinding systems that guide visitors smoothly between destinations, with clear typography and finishes matched to the surrounding architecture and landscape.',
    image: '/assets/aistudio/IMG-20261028-WA0019_6475e2d1.jpg',
    alt: 'Freestanding arched ivory outdoor wayfinding totem sign framed in dark bronze metal',
    category: 'Wayfinding Signage',
    features: [
      'Directional signs and multi-destination arrows',
      'Floor directories and reception directories',
      'Room and department identification panels',
      'Custom outdoor totems and freestanding frames',
    ],
    applications: [
      'Resorts, beaches, and hospitality grounds',
      'Business parks and corporate campuses',
      'Convention centres and multi-wing buildings',
      'Residential complexes and retail plazas',
    ],
  },
  {
    id: 'warehouse-signage',
    brochureNumber: '06',
    title: 'Warehouse Signage',
    shortDescription:
      'Bold, high-visibility safety notices for loading areas and areas with moving equipment.',
    fullDescription:
      'Bold, high-visibility warehouse safety notices built for loading docks, rack aisles, and areas with active forklift and equipment movement. Engineered for quick recognition and durable everyday performance.',
    image: '/assets/aistudio/Caution__Watch_Your_Speed_Sign_c775348b.png',
    alt: 'Yellow and black CAUTION Watch Your Speed forklift safety sign mounted on rack beam',
    category: 'Warehouse & Industrial',
    features: [
      'Safety yellow and black high-contrast layouts',
      'Clear forklift and hazard warning pictograms',
      'Rigid mounting options for steel racks and beams',
      'Built for busy logistics and dispatch environments',
    ],
    applications: [
      'Loading and unloading areas',
      'Forklift aisles and crossing zones',
      'Speed and PPE safety reminders',
      'Storage racks and dispatch hubs',
    ],
  },
  {
    id: 'industrial-signage',
    brochureNumber: '07',
    title: 'Industrial Signage',
    shortDescription:
      'Suspended bay and zone markers sized to be read from across a large floor.',
    fullDescription:
      'Suspended overhead bay markers, zone identifiers, and industrial floor boards sized for clear long-distance legibility across manufacturing plants, logistics facilities, and large warehouse floors.',
    image: '/assets/aistudio/Industrial_Warehouse_Bay_Signs_b5e0364d.png',
    alt: 'Yellow suspended industrial warehouse signs labeled Bay 5, Bay 4, and Bay 3',
    category: 'Warehouse & Industrial',
    features: [
      'Oversized typography readable across wide bays',
      'Overhead cable-rigged and ceiling-suspended mounts',
      'High-visibility colour coding for zone sorting',
      'Consistent series fabrication for full-floor rollouts',
    ],
    applications: [
      'Warehouse bay and lane numbering',
      'Factory floor zone identification',
      'Logistics sorting and staging areas',
      'Industrial plant safety communication',
    ],
  },
  {
    id: 'corporate-signage',
    brochureNumber: '08',
    title: 'Corporate Signage',
    shortDescription:
      'Clean door-level identity for offices, pairing dimensional lettering with a matte name plate.',
    fullDescription:
      'Clean, architectural office identity built for executive floors and departments. Pairing raised dimensional lettering with matte nameplates for cohesive room and department identification across modern workspaces.',
    image: '/assets/aistudio/file_00000000b40c8208aff025dba13a3a4c_e4edceea.png',
    alt: 'Matte black dimensional Office 2 and HR Department corporate wall plaque',
    category: 'Corporate Signage',
    features: [
      'Room and department identification plaques',
      'Raised dimensional lettering on matte backplates',
      'Coordinated fonts and spacing across floors',
      'Template-guided clean wall and door mounting',
    ],
    applications: [
      'Corporate offices and headquarters',
      'HR, finance, and meeting room doors',
      'Co-working spaces and business centres',
      'Executive suites and reception zones',
    ],
  },
  {
    id: 'hotel-signage',
    brochureNumber: '09',
    title: 'Hotel Signage',
    shortDescription:
      'Refined pictogram plates for guest facilities, finished in a warm metallic tone against dark panels.',
    fullDescription:
      'Refined hospitality signage designed to sit gracefully with stone, timber, and textured wall finishes. Featuring coordinated restroom pictogram plates for men, women, shared, and accessible use finished in warm metallic tones against dark panels.',
    image: '/assets/aistudio/IMG-20261028-WA0020_120d4d97.jpg',
    alt: 'Four-piece square matte black and warm gold pictogram set for MALE, WOMAN, TOILET, and DISABLED',
    category: 'Hotel Signage',
    features: [
      'Restroom plates for men, women, shared, and accessible use',
      'Warm metallic-tone icons paired with dark matte panels',
      'Precision-cut raised silhouettes and clean labels',
      'Tailored for cohesive hospitality interiors',
    ],
    applications: [
      'Hotels, resorts, and executive apartments',
      'Banquet halls and convention venues',
      'Fine dining restaurants and lounges',
      'Spa, pool, and guest facility corridors',
    ],
  },
  {
    id: 'architectural-interior-signage',
    brochureNumber: '10',
    title: 'Architectural & Interior Signage',
    shortDescription:
      'Pieces that belong to the space: cut-metal décor, dimensional nameplates and finishes chosen to sit with timber, stone and plaster.',
    fullDescription:
      'Bespoke architectural pieces that belong naturally to the interior: cut-metal decorative wall panels, dimensional residence and office nameplates, and curated surface finishes chosen to complement timber, stone, and plaster.',
    image: '/assets/aistudio/IMG-20261028-WA0023_f0d9bc8e.jpg',
    alt: 'Yashwardhan C-1110 dimensional script lettering nameplate on brushed brass metal plate',
    category: 'Architectural & Interior',
    features: [
      'CNC cut-metal and matte decorative wall décor panels',
      'Custom dimensional script and serif nameplates',
      'Brushed brass, matte black, and architectural finishes',
      'Fabricated to exact wall proportions and interior palettes',
    ],
    applications: [
      'Luxury residences, apartments, and villas',
      'Boutique hotel interiors and feature walls',
      'Design-led offices and studio entrances',
      'Lobby wall art and custom installations',
    ],
  },
  {
    id: 'metal-signages',
    brochureNumber: '11',
    title: 'Metal Signages',
    shortDescription:
      'Engraved metal plaques and finished display pieces, shown alongside table-top displays and die-cut badges.',
    fullDescription:
      'Precision-engraved metal plaques, finished hospitality table-top displays, and custom die-cut badges crafted for durability and refined tactile presentation in indoor and outdoor settings.',
    image: '/assets/aistudio/Hilton_Pool_Rules_Plaque_c2545915.png',
    alt: 'Hilton Mumbai International Airport engraved brushed stainless steel pool rules plaque',
    category: 'Metal Signages',
    features: [
      'Engraved brushed stainless steel plaques with standoffs',
      'Table-top displays and hospitality menu standees',
      'Custom shaped die-cut badges and tags',
      'Weather-ready etching for poolside and exterior use',
    ],
    applications: [
      'Hotel pool rules and regulatory plaques',
      'Restaurant and bistro table-top displays',
      'Custom branded die-cut badges and tags',
      'Commemorative and facility metal plates',
    ],
  },
  {
    id: 'commercial-print-display',
    brochureNumber: '12',
    title: 'Commercial Print & Display',
    shortDescription:
      'Banners, standees, visiting cards and other printed pieces for retail, dining and business spaces.',
    fullDescription:
      'Coordinated commercial printing and display media spanning large-format wall graphics, framed hospitality posters, free-standing and table-top standees, visiting cards, and QR-enabled printed collateral—all built in one consistent identity.',
    image: '/assets/aistudio/file_00000000217c8207b1e6ee3b1a16cf89_b970588f.png',
    alt: 'Mindspace large-format commercial wall print graphic inside a modern dining space',
    category: 'Commercial Print & Display',
    features: [
      'Large-format wall banners and entrance graphics',
      'Slim-framed commercial and hospitality posters',
      'Visiting cards and QR-enabled printed cards',
      'Free-standing and table-top display standees',
    ],
    applications: [
      'Corporate cafeterias and dining courts',
      'Hotel corridors and guest suites',
      'Retail promotions and storefront windows',
      'Branded visiting cards and tabletop menus',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'exit-glow-dark',
    title: 'Auto Glow Emergency Exit (Night Glow)',
    category: 'Auto Glow Signage',
    subCategory: '01 · Auto Glow Signage',
    image: '/assets/aistudio/IMG-20261028-WA0014_b261bf8b.jpg',
    alt: 'Green glowing Auto Glow EXIT sign with running figure and arrow visible in darkness',
    description:
      'High-visibility photoluminescent emergency exit sign engineered to retain a bright green glow during dark conditions and power outages.',
    finish: 'Photoluminescent Auto Glow surface',
    span: 'wide',
  },
  {
    id: 'exit-glow-day',
    title: 'Auto Glow Emergency Exit (Daylight)',
    category: 'Auto Glow Signage',
    subCategory: '01 · Auto Glow Signage',
    image: '/assets/aistudio/IMG-20261028-WA0015_46c7e7a6.jpg',
    alt: 'Green and cream Auto Glow EXIT directional sign mounted on a lit textured wall',
    description:
      'Daylight appearance of the photoluminescent exit board maintaining crisp legibility and figure-ground contrast on neutral interior walls.',
    finish: 'Photoluminescent Auto Glow surface',
    span: 'standard',
  },
  {
    id: 'writer-halo-led',
    title: 'WRITER Backlit Reception Wall',
    category: 'LED Signage',
    subCategory: '02 · LED Signage',
    image: '/assets/aistudio/file_0000000037548207b3e29ada03e7d22f_00e90f97.png',
    alt: 'WRITER backlit diamond emblem and dimensional letters with warm halo LED lighting',
    description:
      'Back-lit diamond emblem and dimensional corporate lettering turning the brand mark into a reception feature wall with a soft halo of light behind every edge.',
    finish: 'Back-lit dimensional letters & halo LED',
    span: 'wide',
  },
  {
    id: 'hotel-room-1116',
    title: 'Suspended Illuminated Room Marker (1116)',
    category: 'LED Signage',
    subCategory: '02 · LED Signage',
    image: '/assets/aistudio/IMG-20261028-WA0022_9eea1006.jpg',
    alt: 'Circular backlit hotel room number 1116 suspended on a black arched bracket',
    description:
      'Minimalist frosted circular room number marker with soft perimeter backlighting suspended from a matte black arched bracket for corridor legibility.',
    finish: 'Frosted backlit disc & black metal arch',
    span: 'tall',
  },
  {
    id: 'restroom-direction-set',
    title: 'Restroom Directional Arrow Plaques',
    category: 'Directional & Reflective',
    subCategory: '03 · Directional Signage',
    image: '/assets/aistudio/IMG-20261028-WA0016_b7785139.jpg',
    alt: 'Paired dark matte restroom directional plaques with raised brushed gold icons and arrows',
    description:
      'Paired dark matte directional plaques featuring raised gold-tone restroom pictograms and arrows placed at decision points for instant clarity.',
    finish: 'Layered matte panel & raised gold icons',
    span: 'standard',
  },
  {
    id: 'no-entry-regulatory',
    title: 'Outdoor Gate NO ENTRY Sign',
    category: 'Directional & Reflective',
    subCategory: '04 · Reflective Signage',
    image: '/assets/aistudio/file_000000009bac820782c850f714f27c29_3eb15485.png',
    alt: 'High-contrast white and red NO ENTRY sign mounted on an outdoor concrete entrance column',
    description:
      'High-contrast regulatory gate sign designed for outdoor driveways and concrete entrance columns so approaching vehicles can read it quickly.',
    finish: 'Reflective weather-resistant rigid board',
    span: 'standard',
  },
  {
    id: 'outdoor-totem',
    title: 'Arched Outdoor Wayfinding Totem',
    category: 'Wayfinding Signage',
    subCategory: '05 · Wayfinding Signage',
    image: '/assets/aistudio/IMG-20261028-WA0019_6475e2d1.jpg',
    alt: 'Freestanding arched ivory outdoor wayfinding totem framed in dark bronze metal',
    description:
      'Free-standing architectural directory totem guiding visitors between campus destinations with clear serif typography inside a slender curved metal frame.',
    finish: 'Powder-coated bronze-tone frame & panel',
    span: 'tall',
  },
  {
    id: 'forklift-caution-sign',
    title: 'CAUTION Watch Your Speed Safety Sign',
    category: 'Warehouse & Industrial',
    subCategory: '06 · Warehouse Signage',
    image: '/assets/aistudio/Caution__Watch_Your_Speed_Sign_c775348b.png',
    alt: 'Yellow and black Caution Watch Your Speed forklift safety sign mounted on rack beam',
    description:
      'Bold, high-visibility warehouse safety notice combining warning typography and a clear forklift pictogram mounted directly to steel racking.',
    finish: 'Safety yellow rigid industrial sheet',
    span: 'standard',
  },
  {
    id: 'warehouse-bay-signs',
    title: 'Suspended Warehouse Bay Markers (Bay 3–5)',
    category: 'Warehouse & Industrial',
    subCategory: '07 · Industrial Signage',
    image: '/assets/aistudio/Industrial_Warehouse_Bay_Signs_b5e0364d.png',
    alt: 'Yellow suspended industrial warehouse signs labeled Bay 5, Bay 4, and Bay 3',
    description:
      'High-contrast yellow overhead bay and zone markers rigged on steel cables and sized to be read from across a large warehouse floor.',
    finish: 'Suspended high-visibility yellow boards',
    span: 'wide',
  },
  {
    id: 'office-hr-3d',
    title: 'Office 2 / HR Department Plaque',
    category: 'Corporate Signage',
    subCategory: '08 · Corporate Signage',
    image: '/assets/aistudio/file_00000000b40c8208aff025dba13a3a4c_e4edceea.png',
    alt: 'Matte black dimensional lettering reading Office 2 over HR Department plaque',
    description:
      'Clean door-level identity for corporate offices, pairing dimensional black lettering with a matte department nameplate for crisp room identification.',
    finish: 'Dimensional lettering & matte nameplate',
    span: 'standard',
  },
  {
    id: 'restroom-icon-grid',
    title: 'Four-Piece Restroom Pictogram Set',
    category: 'Hotel Signage',
    subCategory: '09 · Hotel Signage',
    image: '/assets/aistudio/IMG-20261028-WA0020_120d4d97.jpg',
    alt: 'Four matte black square restroom pictogram plates for Male, Woman, Toilet, and Disabled',
    description:
      'Refined pictogram plates for guest facilities—men, women, shared, and accessible use—finished in a warm metallic tone against dark square panels.',
    finish: 'Dark matte panels & warm metallic icons',
    span: 'standard',
  },
  {
    id: 'monstera-wall-art',
    title: 'Cut-Metal Monstera Décor Panel',
    category: 'Architectural & Interior',
    subCategory: '10 · Architectural & Interior',
    image: '/assets/aistudio/IMG-20261028-WA0021_25df2d69.jpg',
    alt: 'Matte black cut-out monstera leaf decorative wall panel inside a minimalist interior',
    description:
      'Custom cut-metal botanical décor panel chosen to complement timber, stone, and plaster interiors with refined dimensional shadow play.',
    finish: 'Matte black laser-cut décor panel',
    span: 'tall',
  },
  {
    id: 'yashwardhan-nameplate',
    title: 'Yashwardhan C-1110 Nameplate',
    category: 'Architectural & Interior',
    subCategory: '10 · Architectural & Interior',
    image: '/assets/aistudio/IMG-20261028-WA0023_f0d9bc8e.jpg',
    alt: 'Yashwardhan C-1110 dimensional script lettering layered over a brushed brass metal plate',
    description:
      'Dimensional entrance nameplate blending raised matte black script lettering over a vertical brushed brass backing plate.',
    finish: 'Dimensional script & brushed brass plate',
    span: 'tall',
  },
  {
    id: 'hilton-steel-plaque',
    title: 'Hilton Mumbai — Pool Rules Engraved Plaque',
    category: 'Metal Signages',
    subCategory: '11 · Metal Signages',
    image: '/assets/aistudio/Hilton_Pool_Rules_Plaque_c2545915.png',
    alt: 'Brushed stainless steel Hilton Mumbai International Airport pool rules and regulations plaque',
    description:
      'Engraved brushed stainless steel pool rules and regulations plaque featuring crisp dark etching, red prohibition pictograms, and corner standoffs.',
    finish: 'Engraved brushed stainless steel',
    span: 'standard',
  },
  {
    id: 'bistro-table-standee',
    title: 'Bistro Table-Top Display Standee',
    category: 'Metal Signages',
    subCategory: '11 · Metal Signages',
    image: '/assets/aistudio/Cozy_Bistro_Table_with_Gluten-Free_Standee_c740187f.png',
    alt: 'Table-top display standee on a marble bistro table beside wine glasses',
    description:
      'Finished table-top display piece paired with custom printed dining messaging for clean hospitality table presentation.',
    finish: 'Table-top display standee & satin insert',
    span: 'tall',
  },
  {
    id: 'ramen-diecut-tag',
    title: 'Custom Die-Cut Badge',
    category: 'Metal Signages',
    subCategory: '11 · Metal Signages',
    image: '/assets/aistudio/badge_87002320.png',
    alt: 'Custom shaped die-cut textured badge featuring red and yellow ramen bowl artwork',
    description:
      'Custom contour die-cut badge combining crisp edge shaping with textured surface detail and bold graphic illustration.',
    finish: 'Custom contour die-cut badge',
    span: 'standard',
  },
  {
    id: 'mindspace-wall-graphic',
    title: 'Mindspace Large-Format Wall Graphic',
    category: 'Commercial Print & Display',
    subCategory: '12 · Commercial Print & Display',
    image: '/assets/aistudio/file_00000000217c8207b1e6ee3b1a16cf89_b970588f.png',
    alt: 'Wide Mindspace Beyond the Boundaries of Taste wall graphic inside a modern dining space',
    description:
      'Large-format wall banner and graphic installed inside a commercial dining court, delivering vibrant colour accuracy and crisp readability.',
    finish: 'Large-format matte wall print',
    span: 'wide',
  },
  {
    id: 'westin-framed-poster',
    title: 'Westin — Work Well Framed Graphic',
    category: 'Commercial Print & Display',
    subCategory: '12 · Commercial Print & Display',
    image: '/assets/aistudio/file_00000000fa488207b057bbacd7645cec_41f19465.png',
    alt: 'Slim metallic-framed Westin Work Well hospitality graphic displayed on a light stone wall',
    description:
      'Editorial hospitality wall print finished in a slim brass-tone metal frame for refined corridor and guest-zone presentation.',
    finish: 'Satin poster print & slim metallic frame',
    span: 'wide',
  },
  {
    id: 'malabar-qr-card-front',
    title: 'Malabar Hotel Printed Card (Front)',
    category: 'Commercial Print & Display',
    subCategory: '12 · Commercial Print & Display',
    image: '/assets/aistudio/20261104_155850_eb3462b3.jpg',
    alt: 'Printed Malabar Hotel card front featuring custom emblem and elephant border pattern',
    description:
      'Custom branded printed card pairing a geometric motif background with traditional illustration and rounded corner die-cutting.',
    finish: 'Custom rounded printed card',
    span: 'standard',
  },
  {
    id: 'malabar-qr-card-back',
    title: 'Malabar Hotel Printed QR Card (Back)',
    category: 'Commercial Print & Display',
    subCategory: '12 · Commercial Print & Display',
    image: '/assets/aistudio/20261104_155842_2352f368.jpg',
    alt: 'Printed Malabar Hotel card reverse side featuring scannable QR code and contact details',
    description:
      'High-contrast reverse layout designed for effortless QR scanning, clean typographic hierarchy, and unified brand identity.',
    finish: 'Custom rounded printed card',
    span: 'standard',
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-services',
    question: 'What signage services do you provide?',
    answer:
      'BALA MAHENDRA ARTS provides Auto Glow signage, LED signage, directional signage, reflective signage, wayfinding signage, warehouse signage, industrial signage, corporate signage, hotel signage, architectural & interior signage, metal signages, and commercial print & display solutions.',
  },
  {
    id: 'faq-quote',
    question: 'How can I request a quotation?',
    answer:
      'You can request a quotation through our Contact page form or by messaging us directly on WhatsApp. Sharing your chosen service, approximate dimensions, mounting location (indoor or outdoor), and quantity helps us prepare an accurate estimate.',
  },
  {
    id: 'faq-custom',
    question: 'Can I request customised signage?',
    answer:
      'Yes. Most of our work is custom-made to match your exact space, typography, material preference, and brand colours. Tell us what you have in mind and we will suggest suitable fabrication options.',
  },
  {
    id: 'faq-own-design',
    question: 'Can I provide my own design?',
    answer:
      'Certainly. If you already have artwork or a logo file, you can share it with us (vector formats such as PDF, AI, SVG, or high-resolution PNG work best). If you need layout refinements before fabrication, let us know.',
  },
  {
    id: 'faq-references',
    question: 'How do I share reference photographs?',
    answer:
      'The quickest way to share site photos, wall measurements, or inspiration images is via WhatsApp. You can click any WhatsApp enquiry button on this website to start a conversation.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact BALA ARTS?',
    answer:
      'You can reach us on +91 93222 96577, +91 99307 06577, or +91 84338 82338, email balaarts.official@gmail.com, message us on WhatsApp, or visit our workspace in Sakinaka, Mumbai-400072.',
  },
  {
    id: 'faq-project-enquiry',
    question: 'How can I enquire about a project?',
    answer:
      'Browse the Services or Our Projects pages to find styles that suit your needs, then select the enquiry button to send a prefilled message mentioning that specific service or project type.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Customised solutions',
    description:
      'Every board, plaque, and print is tailored to your site dimensions, surface finish, and brand identity.',
  },
  {
    title: 'Creative approach',
    description:
      'Clean typography, balanced proportions, and thoughtful material pairings help your signage stand apart.',
  },
  {
    title: 'Attention to detail',
    description:
      'From laser-cut edges and concealed wiring to crisp alignment during mounting, fine details matter.',
  },
  {
    title: 'Quality workmanship',
    description:
      'Durable substrates and reliable lighting components selected for clear, lasting presentation.',
  },
  {
    title: 'Professional service',
    description:
      'Clear communication from initial concept and material selection through to final handover.',
  },
  {
    title: 'Customer-focused approach',
    description:
      'Responsive enquiry support via WhatsApp, phone, or email so you can discuss ideas easily.',
  },
];

export const BUSINESS_STATS = [
  { value: '1992', label: 'Established in Mumbai' },
  { value: '500+', label: 'Finished Projects' },
  { value: '150+', label: 'Happy Clients' },
  { value: 'Pan-India', label: 'Project Execution' },
];

export const MISSION_VISION = {
  mission:
    'To deliver functional, high-quality signage and visual solutions that help businesses communicate clearly and create impactful spaces.',
  vision:
    'To build a leading pan-India signage brand recognised for innovation, quality and dependable execution.',
};

export const WHO_WE_ARE = {
  lead:
    'Bala Mahendra Arts is a signage, fabrication, printing and custom design business delivering practical and creative visual solutions for commercial and industrial spaces.',
  body:
    'Established in 1992 and based in Sakinaka, Mumbai, we specialise in AutoGlow signage, directional and wayfinding signage, warehouse signage, corporate signage and customised visual solutions. With in-house capabilities in laser engraving, CNC routing and vinyl cutting, we focus on precision, quality finishing and customised execution for clients across India.',
};

export const IN_HOUSE_CAPABILITIES = [
  {
    title: 'Laser Engraving',
    description:
      'Crisp detail on metal plaques, acrylic plates, badges, and architectural signage.',
  },
  {
    title: 'CNC Routing',
    description:
      'Accurate cutting for 3D lettering, decorative wall panels, and custom shapes.',
  },
  {
    title: 'Vinyl Cutting',
    description:
      'Clean typography and graphics for glass partitions, directional systems, and branding.',
  },
];

export const FOUNDER_STORY = {
  heading: 'A Journey Built on Vision',
  founderName: 'Arikrishnan N. Nadar',
  founderRole: 'Founder & Owner, Bala Mahendra Arts',
  quote:
    'I came to Mumbai at 19 with a background in Commercial Art and a determination to build something of my own. I started by cycling from company to company, painting signboards by hand for names like Shipping Corporation of India, Parke-Davis, Bombay Dyeing and Pidilite Industries. As the work grew, I built a team, opened my first workspace and laid the foundation for Bala Mahendra Arts. When digital media arrived, I trained in DTP and invested in modern printing and laser technology, moving from hand-painted work to advanced production while keeping the values we began with. What started with a bicycle and a paintbrush has grown into a business built on experience and adaptability. Our belief remains the same: learn, adapt and keep moving forward.',
};

export const CLIENTELE_INTRO =
  'We take pride in serving a diverse range of clients across various industries, delivering innovative and high-quality signage solutions that bring their brands to life. Their trust and continued support inspire us to push creative boundaries, maintain exceptional craftsmanship, and deliver impactful visual experiences. Every partnership reflects our commitment to quality, reliability, and long term client satisfaction.';

export const CLIENTELE_LIST = [
  {
    name: 'Talib & Shamsi',
    note: 'Experience Excellence',
    logo: '/assets/aistudio/clients/talib-shamsi.png',
  },
  {
    name: 'Writer',
    note: 'Corporate & Workspace',
    logo: '/assets/aistudio/clients/writer.png',
  },
  {
    name: 'The Westin Mumbai Powai Lake',
    note: 'Hospitality',
    logo: '/assets/aistudio/clients/westin.png',
  },
  {
    name: 'Renaissance Mumbai',
    note: 'Hotel & Convention Centre',
    logo: '/assets/aistudio/clients/renaissance.png',
  },
  {
    name: 'JW Marriott Mumbai Sahar',
    note: 'Hospitality',
    logo: '/assets/aistudio/clients/jw-marriott.png',
  },
  {
    name: 'Marriott Executive Apartments',
    note: 'Lakeside Chalet – Mumbai',
    logo: '/assets/aistudio/clients/marriott-executive.png',
  },
  {
    name: 'Holiday Inn',
    note: 'An IHG Hotel',
    logo: '/assets/aistudio/clients/holiday-inn.png',
  },
  {
    name: 'Pidilite Industries Limited',
    note: 'Industrial',
    logo: '/assets/aistudio/clients/pidilite.png',
  },
  {
    name: 'SCI / MTI',
    note: 'Shipping Corporation of India',
    logo: '/assets/aistudio/clients/sci-mti.png',
  },
  {
    name: 'Mindspace Business Parks',
    note: 'Commercial Campus',
    logo: '/assets/aistudio/clients/mindspace.png',
  },
  {
    name: 'K Raheja Corp',
    note: 'Real Estate & Commercial',
    logo: '/assets/aistudio/clients/k-raheja.png',
  },
  {
    name: 'NTT DATA',
    note: 'Technology',
    logo: '/assets/aistudio/clients/ntt-data.png',
  },
  {
    name: 'Ramada Powai',
    note: 'Hotel & Convention Centre',
    logo: '/assets/aistudio/clients/ramada.png',
  },
  {
    name: 'The Residence',
    note: 'K. Raheja Group Hotel',
    logo: '/assets/aistudio/clients/the-residence.png',
  },
];

