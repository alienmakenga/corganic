export interface NavLink { label: string; href: string; }
export interface Founder { name: string; role: string; image: string; bio: string; objectPosition?: string; }
export interface ValueStage { id: string; number: string; title: string; description: string; points: string[]; }
export interface Product { title: string; description: string; customers: string; status: string; image: string; }
export interface RoadmapPhase { phase: string; period: string; title: string; activities: string[]; }
export interface ImpactRow { area: string; indicators: string; }
export interface ContactInfo { address: string; phone: string; email: string; }

export const siteContent = {
  brand: { name: "ROOTS TO LIFE ORGANIC LTD", tagline: "From Living Soil to Healthy People", promise: "Healthy soil. Clean farming. Better food. Healthier communities." },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Our Approach", href: "#approach" },
    { label: "Value Chain", href: "#value-chain" },
    { label: "Products & Services", href: "#products" },
    { label: "Contact", href: "#contact" },
  ] as NavLink[],
  founders: [
    { name: "HABIYAREMYE Bienvenue", role: "CEO", image: "/images/founder-1.jpeg", bio: "“Building from the soil upward, bringing people, ideas and resources together to turn agricultural potential into lasting change.”", objectPosition: "center 20%" },
    { name: "KWIZABIGIRA Frederic", role: "CFO", image: "/images/founder-2.jpeg", bio: "“I believe sustainable agriculture needs more than good ideas; it needs sound economics, bold entrepreneurship and a business model built to endure.”", objectPosition: "center 15%" },
    { name: "MUNYAMAKENGA Daniel", role: "CTO", image: "/images/founder-3.jpg", bio: "“Love nature & build where technology meets ecology, engineering systems that help life thrive rather than merely function.”", objectPosition: "center top" },
  ] as Founder[],
  location: "Batima, Rweru Sector, Bugesera District, Rwanda",
  valueChain: [
    { id: "soil", number: "01", title: "Living Soil", description: "Soil and water assessment, organic matter management, crop rotation, mulching, soil cover and erosion control.", points: ["Soil and water assessment", "Organic matter management", "Crop rotation", "Mulching and soil cover", "Erosion control"] },
    { id: "inputs", number: "02", title: "Organic Inputs", description: "Vermicompost, BSF frass-based soil amendments and permitted biological pest-management approaches.", points: ["Vermicompost", "BSF frass amendments", "Biological pest management"] },
    { id: "seedlings", number: "03", title: "Seedlings & Farming", description: "Traceable planting materials, nursery production, vegetables, fruits and integrated pest management.", points: ["Traceable planting materials", "Nursery production", "Vegetables and fruits", "Integrated pest management"] },
    { id: "circular", number: "04", title: "Circular Animal System", description: "Suitable organic residue recovery through BSF, validated larvae feed applications and a biosecure poultry pilot.", points: ["Organic residue recovery via BSF", "Validated larvae feed", "Biosecure poultry pilot"] },
    { id: "quality", number: "05", title: "Quality & Traceability", description: "Production records, batch identification, input records, harvest documentation, appropriate testing and transparent product information.", points: ["Production records", "Batch identification", "Input and harvest documentation", "Appropriate testing"] },
    { id: "markets", number: "06", title: "Markets & Consumers", description: "Direct customers, retailers, farmer groups, cooperatives and institutions.", points: ["Direct customers", "Retailers", "Farmer groups and cooperatives", "Institutions"] },
  ] as ValueStage[],
  products: [
    { title: "Soil Health & Organic Amendments", description: "Locally developed vermicompost and soil amendments designed to support soil structure and nutrient cycling, with appropriate quality checks and application guidance.", customers: "Farmers, nurseries, cooperatives and agricultural retailers", status: "", image: "/images/soil.jpg" },
    { title: "Seedlings & Nursery Production", description: "Vegetable, fruit and agroforestry planting materials, supported by variety identification, source records and nursery quality checks.", customers: "Farmers, households, institutions and agroforestry projects", status: "", image: "/images/seedlings.jpg" },
    { title: "Fresh Farm Produce", description: "Selected vegetables and fruits grown using documented production practices, with attention to harvesting, handling and product traceability.", customers: "Households, retailers, restaurants and institutional buyers", status: "", image: "/images/produce.jpg" },
    { title: "Farmer Training & Advisory", description: "Practical learning in soil health, composting, nursery management, integrated pest management and farm business skills.", customers: "Farmers, cooperatives, schools and development organisations", status: "", image: "/images/training.jpg" },
  ] as Product[],
  roadmap: [
    { phase: "Phase 01", period: "Dec 2026 – Jan 2027", title: "Formalise & Design", activities: ["Agree founders' roles and ownership", "Check and register company name", "Prepare governance documents", "Assess site", "Identify customers, suppliers, regulatory needs"] },
    { phase: "Phase 02", period: "Jan – Mar 2027", title: "Build Market & Mobilise", activities: ["Brand development", "Buyer interviews", "Product and price validation", "Supplier relationships", "Budget and financing"] },
    { phase: "Phase 03", period: "Apr – Jul 2027", title: "BSF & Nursery Pilots", activities: ["Develop BSF pilot", "Establish feedstock records", "Set up nursery production", "Develop demonstration plots", "Test initial outputs"] },
    { phase: "Phase 04", period: "Jul – Sep 2027", title: "Vermicompost & Poultry Readiness", activities: ["Develop vermicompost production", "Trial-market products", "Assess poultry feasibility", "Complete veterinary and biosecurity prep", "Introduce small poultry flock if ready"] },
  ] as RoadmapPhase[],
  impact: [
    { area: "Soil", indicators: "Soil organic matter, selected soil indicators, managed area" },
    { area: "Circular economy", indicators: "Organic waste received, processed and recovered" },
    { area: "Water", indicators: "Water consumption and irrigation records" },
    { area: "Biodiversity", indicators: "Habitat activities and crop diversity" },
    { area: "Community", indicators: "People trained and jobs created" },
    { area: "Markets", indicators: "Customers, repeat purchases and traceable batches" },
  ] as ImpactRow[],
  contact: { address: "Batima, Rweru Sector, Bugesera District, Rwanda", phone: "+250 788 000 000", email: "hello@rootstolife.rw" } as ContactInfo,
};
