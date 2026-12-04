/* ==========================================================================
   MADHUR ELECTRICALS — CONSULTANTS & ENGINEERS
   Keep `const BROCHURE_PHOTOS = { ... };` at the top of script.js,
   or if not defined, fallback placeholders will render automatically.
   ========================================================================== */

if (typeof BROCHURE_PHOTOS === 'undefined') {
  window.BROCHURE_PHOTOS = {};
}

const HERO_SLIDES = [
  {
    photoKey: 'p4_yard',
    headline: 'ENSURING THE RELIABILITY AND SAFETY OF YOUR ELECTRICAL SYSTEMS',
    subtext: 'Enhancing system performance, operational efficiency, and safety from 440V to 220kV since 1999.'
  },
  {
    photoKey: 'p6_scada',
    headline: 'PROTECTION RELAY TESTING & IEC 61850 SUBSTATION AUTOMATION',
    subtext: 'Secondary & primary injection testing, disturbance record analysis, and GOOSE / MODBUS engineering.'
  },
  {
    photoKey: 'p4_lineup',
    headline: 'ERECTION, TESTING, COMMISSIONING & RETROFITTING OF SWITCHGEAR',
    subtext: 'Authorized multi-vendor expertise across ACB, VCB, OCB, SF6 circuit breakers, RMU, CT, PT, and MV panels.'
  },
  {
    photoKey: 'p5_crew',
    headline: '24/7 OPERATION & MAINTENANCE OF 132kV AND 220kV EHV SUBSTATIONS',
    subtext: 'Trusted Annual Maintenance Contracts for wind energy, oil refineries, steel plants, and state utilities.'
  }
];

const SERVICES_CATALOG = [
  {
    slug: 'relay-studies',
    title: 'Protection Relay Testing and Power System Studies',
    heroTitle: 'PROTECTION RELAY TESTING & POWER SYSTEM STUDIES',
    cardPhoto: 'p3_transit',
    bannerPhoto: 'p6_scada',
    backdropPhoto: 'p2_ctrl',
    description:
      'With over 25 years of field expertise in industrial distribution networks, utilities, and generation plants, Madhur Electricals specializes in comprehensive protection relay testing, coordination, and IEC 61850 engineering. Our specialized engineers execute detailed diagnostics across electromechanical, static, and numerical relays of all OEM makes including English Electric, Alstom, Areva, Schneider, ABB, Siemens, Jyoti, Easun Reyrolle, Ashida, and GE.',
    activities: [
      'Electromechanical, Static & Numerical Relay Testing by Secondary Injection',
      'Protection Tripping Verification by Primary Current Injection',
      'Auxiliary Relays Operation Pick-up & Drop-off Testing',
      'IEC 61850 Engineering (Relay Communication — GOOSE, MODBUS)',
      'Relay Programming, Troubleshooting & Disturbance Record Analysis',
      'Restricted Earth Fault (REF) Protection Scheme for Transformers',
      'Transformer, Generator & Bus-Bar Differential Protection Schemes',
      'Synchronizing Scheme for Parallel Operation of Generator with Grid',
      'Fast Bus Transfer (FBT) Scheme for 2-Incomer & 1-Bus-Coupler System',
      'Independent, Manual, Auto Bus Transfer & Reverse Blocking Schemes'
    ],
    toolsUsed: [
      { name: 'SECONDARY CURRENT INJ. KIT', qty: '01 No.' },
      { name: 'PRIMARY CURRENT INJ. KIT', qty: '04 Nos.' },
      { name: 'TIME ANALYSER (TIMER)', qty: '05 Nos.' },
      { name: 'CT POLARITY TESTER', qty: '02 Nos.' },
      { name: 'AC/DC SOURCE', qty: '01 No.' },
      { name: 'ABB EKIP T&P TEST KIT', qty: '01 No.' }
    ]
  },
  {
    slug: 'testing-commissioning',
    title: 'Testing and Commissioning of Electrical Assets',
    heroTitle: 'TESTING AND COMMISSIONING OF ELECTRICAL ASSETS',
    cardPhoto: 'p4_yard',
    bannerPhoto: 'p4_yard',
    backdropPhoto: 'p7_dual',
    description:
      'Madhur Electricals provides end-to-end testing and commissioning for both Outdoor Substations (up to 220kV EHV level) and Indoor Substations (HT/LT level). Utilizing our in-house fleet of 25 calibrated diagnostic test kits, we verify dielectric integrity, contact and winding resistance, insulation health, and protection compliance prior to energization.',
    activities: [
      'Outdoor Substation Circuit Breakers, Lightning Arresters & Isolators',
      'Current Transformers (CT) & Potential Transformers (PT) Testing',
      'Power Transformer & Distribution Transformer Commissioning',
      'Control & Relay Panels, RTCC Panels, Battery & Battery Chargers',
      'Indoor HT/LT Switchgear & HT/LT Power Cable Hi-Pot / IR Testing',
      'MCC, PCC, APFC, PDB, LDB & DCDB Panel Commissioning',
      'Transformer Oil BDV Testing up to 100kV & Oil Filtration Diagnostics',
      'High-Voltage Dielectric Testing up to 35kV & Earth Grid Resistance'
    ],
    toolsUsed: [
      { name: 'TRANSFORMER TEST KIT', qty: '02 Nos.' },
      { name: 'WINDING RESISTANCE KIT', qty: '01 No.' },
      { name: 'OIL BDV TEST KIT (100 kV)', qty: '01 No.' },
      { name: 'HV TEST SET UPTO 35KV', qty: '01 No.' },
      { name: 'MEGGER 5KV & 1KV', qty: '07 Nos.' },
      { name: 'CONTACT RESISTANCE KIT', qty: '04 Nos.' }
    ]
  },
  {
    slug: 'installations-retrofit',
    title: 'Installations, Retrofitting and Overhauling',
    heroTitle: 'INSTALLATIONS, RETROFITTING & SWITCHGEAR OVERHAULING',
    cardPhoto: 'p4_lineup',
    bannerPhoto: 'p4_lineup',
    backdropPhoto: 'p9_busbar',
    description:
      'Since 1999, we have executed erection, retrofitting, revamping, overhauling, servicing, and preventive or breakdown maintenance of ACB, VCB, OCB, RMU, and SF6 gas circuit breakers from 440V to 220kV. We are well-versed in after-sales services for switchgear from SIEMENS, L&T, CGL, JYOTI, BHEL, SCHNEIDER ELECTRIC, and ABB.',
    activities: [
      'Erection & Retrofitting of ACB, VCB, OCB & SF6 Circuit Breakers',
      'Ring Main Unit (RMU) & Medium Voltage (MV) Panel Modernization',
      'Preventive & Breakdown Maintenance from 440V to 220kV Level',
      'Vacuum Interrupter Integrity Testing via VIDAR Test Kit',
      'SF6 Gas Leakage Detection & Breaker Timing / Travel Analysis',
      'Supply of Critical Switchgear Spares, Consumables & New Panels',
      'Siemens Sentron WL & ABB Ekip Trip Unit Diagnostics & Retrofits',
      'Busbar Trunking, Insulator Replacement & Mechanical Overhauling'
    ],
    toolsUsed: [
      { name: 'VIDAR TEST KIT', qty: '01 No.' },
      { name: 'SIEMENS SENTRON WL KIT', qty: '01 No.' },
      { name: 'ABB EKIP T&P TEST KIT', qty: '01 No.' },
      { name: 'GAS LEAKAGE DETECTOR', qty: '02 Nos.' },
      { name: 'CONTACT RESISTANCE KIT', qty: '04 Nos.' },
      { name: 'IMPACT WRENCH (BOSCH)', qty: '01 No.' }
    ]
  },
  {
    slug: 'revamping-substations',
    title: 'Revamping & 24/7 O&M of Sub-Stations',
    heroTitle: 'REVAMPING & 24/7 O&M OF EHV SUB-STATIONS',
    cardPhoto: 'p5_crew',
    bannerPhoto: 'p3_bay',
    backdropPhoto: 'p4_omicron',
    description:
      'Madhur Electricals possesses a dedicated team of 62 experienced engineers, licensed supervisors, and technicians for 24-hour operation and maintenance of 33kV, 132kV, and 220kV Extra High Voltage (EHV) substations. We are entrusted with Annual Maintenance Contracts (AMC) by leading organizations in the wind power, steel, and oil refinery sectors.',
    activities: [
      '24-Hour Operation & Maintenance of 33kV, 132kV & 220kV Substations',
      'Annual Maintenance Contracts (AMC) for Wind Power & Oil Refineries',
      'Entrusted EHV O&M for Enercon, Suzlon, Inox Wind & JSW Wind Energy',
      'Substation AMC & Breakdown Recovery for Nayara Energy & AM/NS India',
      'Strategic Stocking of Essential Critical Switchgear Spares',
      'Substation Revamping, Panel Replacement & Emergency Fault Restoration',
      'Periodic Thermography, Earth Pit Maintenance & Battery Bank Care',
      'Statutory Compliance & Safety Audits under Govt. License MC-13897'
    ],
    toolsUsed: [
      { name: 'EARTH TESTER', qty: '02 Nos.' },
      { name: 'TRAFO OIL TEST SETUP', qty: '01 No.' },
      { name: 'LEAKAGE CURRENT METER', qty: '01 No.' },
      { name: 'GRAVITY METER', qty: '01 No.' },
      { name: 'MEDIUM & LOW VTG. DETECTORS', qty: '02 Nos.' },
      { name: 'MULTIMETERS & CLAMP METERS', qty: '07 Nos.' }
    ]
  },
  {
    slug: 'manpower-fat',
    title: 'Technical Manpower Outsourcing & FAT Support',
    heroTitle: 'MANPOWER OUTSOURCING SERVICES & FAT SUPPORT',
    cardPhoto: 'p6_fat',
    bannerPhoto: 'p6_plc',
    backdropPhoto: 'p6_fat',
    description:
      'In addition to our core engineering and consulting services, Madhur Electricals provides skilled technical manpower outsourcing to support your operational needs. Leverage our pool of 62 reliable, highly trained electrical professionals to augment your project teams, ensure compliance, and maintain stringent quality standards without increasing permanent headcount.',
    activities: [
      'Factory Acceptance Testing (FAT) Execution & Validation Engineers',
      'Control & Power Panel Assembly and Intricate Ferruling / Wiring',
      'Deputation of Protection & Commissioning Engineers for Site Projects',
      'Licensed Electrical Supervisors (Lic. No. MS-32857) & PWD Wiremen',
      'Switchgear Service Engineers (SWGR) & Service Technicians',
      '33 Qualified ITI Electricians & EHV Line Technical Staff'
    ],
    toolsUsed: [
      { name: 'SECONDARY CURRENT INJ. KIT', qty: '01 No.' },
      { name: 'PRIMARY CURRENT INJ. KIT', qty: '04 Nos.' },
      { name: 'MULTIMETER (TRUE-RMS)', qty: '04 Nos.' },
      { name: 'CLAMP ON METER', qty: '03 Nos.' },
      { name: 'MEGGER 1KV & 5KV', qty: '07 Nos.' },
      { name: 'INSULATED FIELD TOOL KITS', qty: 'Complete Set' }
    ]
  }
];

const ALL_25_EQUIPMENTS = [
  { no: '01', name: 'VIDAR TEST KIT', qty: '01 No.' },
  { no: '02', name: 'TIME ANALYSER (TIMER)', qty: '05 Nos.' },
  { no: '03', name: 'PRIMARY CURRENT INJ. KIT', qty: '04 Nos.' },
  { no: '04', name: 'SECONDARY CURRENT INJ. KIT', qty: '01 No.' },
  { no: '05', name: 'TRANSFORMER TEST KIT', qty: '02 Nos.' },
  { no: '06', name: 'WINDING RESISTANCE KIT', qty: '01 No.' },
  { no: '07', name: 'OIL BDV TEST KIT (100 kV)', qty: '01 No.' },
  { no: '08', name: 'TRAFO OIL TEST SETUP', qty: '01 No.' },
  { no: '09', name: 'MEGGER 5KV', qty: '04 Nos.' },
  { no: '10', name: 'MEGGER 1KV', qty: '03 Nos.' },
  { no: '11', name: 'EARTH TESTER', qty: '02 Nos.' },
  { no: '12', name: 'GAS LEAKAGE DETECTOR', qty: '02 Nos.' },
  { no: '13', name: 'CONTACT RESISTANCE KIT', qty: '04 Nos.' },
  { no: '14', name: 'HV TEST SET UPTO 35KV', qty: '01 No.' },
  { no: '15', name: 'AC/DC SOURCE', qty: '01 No.' },
  { no: '16', name: 'GRAVITY METER', qty: '01 No.' },
  { no: '17', name: 'LEAKAGE CURRENT METER', qty: '01 No.' },
  { no: '18', name: 'MULTIMETER', qty: '04 Nos.' },
  { no: '19', name: 'CLAMP ON METER', qty: '03 Nos.' },
  { no: '20', name: 'CT POLARITY TESTER', qty: '02 Nos.' },
  { no: '21', name: 'MEDIUM VTG. DETECTOR', qty: '01 No.' },
  { no: '22', name: 'LOW VTG. DETECTOR', qty: '01 No.' },
  { no: '23', name: 'IMPACT WRENCH (BOSCH)', qty: '01 No.' },
  { no: '24', name: 'SIEMENS SENTRON WL', qty: '01 No.' },
  { no: '25', name: 'ABB EKIP T&P TEST KIT', qty: '01 No.' }
];

const KEY_CLIENTS_LIST = [
  { name: 'AM/NS INDIA', sub: 'ArcelorMittal Nippon Steel', color: '#D9232E' },
  { name: 'MAHATRANSCO', sub: 'MSETCL State Transmission', color: '#071F7A' },
  { name: 'MAHADISCOM', sub: 'MSEDCL State Distribution', color: '#155E95' },
  { name: 'RELIANCE', sub: 'Industries Limited', color: '#0A3A82' },
  { name: 'SUZLON', sub: 'Wind Energy & 220kV AMC', color: '#007A53' },
  { name: 'ENERCON', sub: 'WindWorld India Ltd.', color: '#00629B' },
  { name: 'JINDAL', sub: 'Steel & Power', color: '#E85D1A' },
  { name: 'JSW ENERGY', sub: 'JSW Wind & Power', color: '#0B3C8C' },
  { name: 'NAYARA ENERGY', sub: 'Oil Refinery EHV O&M', color: '#007396' },
  { name: 'ESSAR STEEL', sub: 'Heavy Metallurgy', color: '#00549F' },
  { name: 'ESSAR POWER', sub: 'Power Generation', color: '#00549F' },
  { name: 'ESSAR OIL', sub: 'Refinery Infrastructure', color: '#00549F' },
  { name: 'INOX WIND', sub: 'Greening India', color: '#1D70B8' },
  { name: 'WONDER CEMENT', sub: 'Industrial Manufacturing', color: '#B81D24' },
  { name: 'SEMBCORP', sub: 'Energy India', color: '#00685B' },
  { name: 'CONTINUUM', sub: 'Green Energy', color: '#2E7D32' },
  { name: 'MAHINDRA', sub: 'Mahindra Rise', color: '#C8102E' },
  { name: 'KIRLOSKAR', sub: 'Kirloskar Ferrous', color: '#00695C' },
  { name: 'KSB PUMPS', sub: 'Industrial Engineering', color: '#004B87' },
  { name: 'EPCOS / TDK', sub: 'Power Electronics', color: '#005BAC' },
  { name: 'TAPARIA TOOLS', sub: 'Nashik Industrial', color: '#C62828' },
  { name: 'JINDAL POLY', sub: 'Jindal Poly Films', color: '#071F7A' },
  { name: 'SUPREME', sub: 'Industries Limited', color: '#D32F2F' },
  { name: 'ISMT LTD.', sub: 'Seamless Tubes & Steel', color: '#1565C0' },
  { name: 'REMI METALS', sub: 'Alloy & Stainless', color: '#283593' },
  { name: 'HARDY SPICER', sub: 'Hindustan Hardy Spicer', color: '#0D47A1' },
  { name: 'BGPPL', sub: 'Bilt Graphic Paper', color: '#1B5E20' },
  { name: 'SEAGRAM’S', sub: 'Process Manufacturing', color: '#4A148C' }
];

const BROCHURE_GALLERY_ITEMS = [
  { key: 'p2_md', page: 'Page 02 · Leadership', title: 'Prakash Patil — Managing Director', desc: 'Over two decades of leadership in 440V–220kV substation testing, commissioning, and consulting.' },
  { key: 'p2_ctrl', page: 'Page 02 · Introduction', title: 'Control & Relay Panel Diagnostics', desc: 'On-site secondary injection and annunciator verification inside an energized HT control room.' },
  { key: 'p3_transit', page: 'Page 03 · Experience', title: 'Protection Scheme Engineering', desc: 'Relay logic modelling, disturbance record analysis, and IEC 61850 engineering.' },
  { key: 'p3_bay', page: 'Page 03 · Experience', title: '11kV Switchgear Sub-Section Bay-15', desc: 'Erection, retrofitting, and preventive maintenance of HT/LT switchgear lineups.' },
  { key: 'p4_yard', page: 'Page 04 · Outdoor Substation', title: 'EHV Outdoor Switchyard Commissioning', desc: 'Testing of circuit breakers, lightning arresters, isolators, CTs, PTs, and power transformers.' },
  { key: 'p4_lineup', page: 'Page 04 · Indoor Substation', title: 'Indoor HT/LT Switchgear Lineup', desc: 'Commissioning of HT/LT switchgear, MCC, PCC, APFC, PDB, LDB, and DCDB panels.' },
  { key: 'p4_omicron', page: 'Page 04 · Relay Testing', title: 'OMICRON CMC 356 Secondary Injection', desc: 'Numerical relay testing, pick-up/drop-off verification, and GOOSE communication.' },
  { key: 'p5_crew', page: 'Page 05 · Team Collaboration', title: 'Protection Relay Testing Crew', desc: 'Experienced engineers and technicians dedicated to 24-hour EHV substation O&M.' },
  { key: 'p5_abbkit', page: 'Page 05 · Adaptability', title: 'ABB Ekip T&P Diagnostic Kit', desc: 'Specialized OEM diagnostic interfaces and critical switchgear spares inventory.' },
  { key: 'p6_scada', page: 'Page 06 · Automation', title: 'ABB SSC600 Single Line Diagram HMI', desc: 'Substation automation and centralized feeder protection single-line monitoring.' },
  { key: 'p6_plc', page: 'Page 06 · Panel Assembly', title: 'Control Panel Ferruling & PLC Wiring', desc: 'High-precision control and power panel assembly and intricate wiring.' },
  { key: 'p6_fat', page: 'Page 06 · Manpower Outsourcing', title: 'Factory Acceptance Testing (FAT)', desc: 'Qualified engineers executing and validating comprehensive FAT procedures.' },
  { key: 'p7_dual', page: 'Page 07 · Testing Equipments', title: 'Primary & Secondary Injection Workstation', desc: 'Calibrated multi-kit diagnostic setup for protection relay and breaker timing tests.' },
  { key: 'p7_hv', page: 'Page 07 · Testing Equipments', title: '35kV High-Voltage Test Set', desc: 'AC/DC high-voltage dielectric withstand testing instrument up to 35kV.' },
  { key: 'p7_tools', page: 'Page 07 · Testing Equipments', title: 'Field Switchgear Service Tool Kit', desc: 'Insulated mechanical and electrical hand tools for breaker overhauling.' },
  { key: 'p9_busbar', page: 'Page 09 · Trust & Collaboration', title: 'Busbar & Protection Logic Commissioning', desc: 'Main R-Y-B copper busbar inspection and relay parameterization on site.' }
];

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateImages();
  renderHomeServices();
  renderClientsGrid();
  renderHomeRecognition();
  renderAll25Tools();
  renderFullGallery();
  initHeroSlider();
  initMobileMenu();
});

function getPhotoSrc(key) {
  if (typeof BROCHURE_PHOTOS !== 'undefined' && BROCHURE_PHOTOS[key]) {
    return BROCHURE_PHOTOS[key];
  }
  return '';
}

function hydrateImages() {
  document.querySelectorAll('img[data-photo-key]').forEach(img => {
    const key = img.getAttribute('data-photo-key');
    const src = getPhotoSrc(key);
    if (src) img.src = src;
  });

  const aboutBg = document.getElementById('aboutHeroBg');
  if (aboutBg) aboutBg.style.backgroundImage = `url('${getPhotoSrc('p4_yard')}')`;

  const toolsBg = document.getElementById('toolsHeroBg');
  if (toolsBg) toolsBg.style.backgroundImage = `url('${getPhotoSrc('p7_dual')}')`;

  const galleryBg = document.getElementById('galleryHeroBg');
  if (galleryBg) galleryBg.style.backgroundImage = `url('${getPhotoSrc('p4_lineup')}')`;

  const contactBg = document.getElementById('contactHeroBg');
  if (contactBg) contactBg.style.backgroundImage = `url('${getPhotoSrc('p5_crew')}')`;
}

/* ==========================================================================
   HERO CAROUSEL (MATCHING 11474.png)
   ========================================================================== */
let currentHeroSlide = 0;
function initHeroSlider() {
  setHeroSlide(0);
  document.querySelectorAll('.hero-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      setHeroSlide(parseInt(dot.getAttribute('data-slide'), 10));
    });
  });

  setInterval(() => {
    setHeroSlide((currentHeroSlide + 1) % HERO_SLIDES.length);
  }, 5500);
}

function setHeroSlide(index) {
  currentHeroSlide = index;
  const slide = HERO_SLIDES[index];
  const bg = document.getElementById('heroSlideBg');
  const title = document.getElementById('heroHeadline');
  const sub = document.getElementById('heroSubtext');

  if (bg) bg.style.backgroundImage = `url('${getPhotoSrc(slide.photoKey)}')`;
  if (title) title.textContent = slide.headline;
  if (sub) sub.textContent = slide.subtext;

  document.querySelectorAll('.hero-dot').forEach((d, idx) => {
    d.classList.toggle('active', idx === index);
  });
}

/* ==========================================================================
   RENDER HOME SERVICES WITH "MORE ○" BUTTONS (11475.png - 11477.png)
   ========================================================================== */
function renderHomeServices() {
  const grid = document.getElementById('homeServicesGrid');
  if (!grid) return;

  grid.innerHTML = SERVICES_CATALOG.map(service => `
    <article class="service-card-item" onclick="openServiceDetail('${service.slug}')">
      <div class="service-img-wrap">
        <img src="${getPhotoSrc(service.cardPhoto)}" alt="${service.title}" />
      </div>
      <div class="service-card-footer">
        <h3 class="service-card-title">${service.title}</h3>
        <button type="button" class="more-action-btn" aria-label="More about ${service.title}">
          <span class="more-action-text">MORE</span>
          <span class="more-action-circle"></span>
        </button>
      </div>
    </article>
  `).join('');
}

/* ==========================================================================
   OPEN DEDICATED SERVICE DETAIL TAB (MATCHING 11482.png & 11483.png)
   ========================================================================== */
window.openServiceDetail = function(slug) {
  const service = SERVICES_CATALOG.find(s => s.slug === slug) || SERVICES_CATALOG[0];

  const heroBg = document.getElementById('detailHeroBg');
  const heroTitle = document.
