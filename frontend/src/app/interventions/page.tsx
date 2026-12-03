"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function InterventionsPage() {
  const [view, setView] = useState("grid");
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(null);

  const interventions = [
    { 
      id: 1, 
      name: "Light-Coloured Surface Treatment", 
      cat: "Reflective", 
      icon: "🎨",
      image: "/interventions/intervention_1.png",
      imagePrompt: "white reflective coating on urban pavement street, reducing heat, professional photography",
      shortDesc: "Reflective coatings on pavement",
      fullDesc: "Application of light or white reflective coatings on pavement surfaces to increase solar reflectance (albedo) and reduce heat absorption.",
      materials: "White or light-colored paint, reflective coating compound, epoxy resin, titanium dioxide pigments, primer, sealant",
      benefits: "Reduces temperature, cost-effective, low maintenance, immediate effect",
      when: "Best applied before or during hot season",
      cost: "Low", 
      cool: "44C",
      water: "None",
      time: "Medium"
    },
    { 
      id: 2, 
      name: "Tensile Shade Sail", 
      cat: "Shade", 
      icon: "⛵",
      image: "/interventions/intervention_2.png",
      imagePrompt: "modern white tensile shade sail structure in urban plaza, sunny day, architectural photography",
      shortDesc: "Fabric shade structures",
      fullDesc: "Deployment of high-strength fabric shade sails suspended between structural supports to provide immediate sun protection and direct shading.",
      materials: "HDPE fabric (high-density polyethylene), UV-resistant synthetic fabric, stainless steel hardware, galvanized steel posts, cables and turnbuckles, concrete footings",
      benefits: "Quick installation, high cooling, flexible design, no water needed",
      when: "Install before peak summer months",
      cost: "Low", 
      cool: "53C",
      water: "None",
      time: "Short-Medium"
    },
    { 
      id: 3,
      image: "/interventions/intervention_3.png",
      name: "Native Shade Trees", 
      cat: "Nature", 
      icon: "🌳",
      imagePrompt: "large mature native shade trees in urban street, casting shadows, environmental photography",
      shortDesc: "Plant shade trees",
      fullDesc: "Planting of native species that provide substantial shade canopy coverage over decades while creating habitat and improving air quality.",
      materials: "Native tree species, fertilizer, mulch, peat moss, tree guards, stakes, ties, loam soil, compost",
      benefits: "Long-term cooling, improves air quality, biodiversity, 50+ year lifespan",
      when: "Plant during dormant season (winter/early spring)",
      cost: "Low", 
      cool: "45C",
      water: "Medium",
      time: "Long-term"
    },
    { 
      id: 4,
      image: "/interventions/intervention_4.png",
      name: "Rain Garden / Planted Bioswale", 
      cat: "Water", 
      icon: "🌊",
      imagePrompt: "rain garden bioswale with native plants, water management, sustainable urban design, professional photograph",
      shortDesc: "Planted depressions for stormwater",
      fullDesc: "Shallow, planted depressions that capture and filter stormwater while providing vegetation-based cooling through evapotranspiration.",
      materials: "Topsoil, mulch, gravel, native plants, landscaping fabric, stones, compost, sand layers, perforated pipe",
      benefits: "Manages stormwater, improves drainage, creates green spaces, reduces flooding",
      when: "Install at start of rainy season",
      cost: "Med", 
      cool: "27C",
      water: "Medium",
      time: "Long-term"
    },
    { 
      id: 5,
      image: "/interventions/intervention_5.png",
      name: "Shaded Drinking-Water/Refill Point", 
      cat: "Hydration", 
      icon: "💧",
      imagePrompt: "modern public water fountain with shade canopy in urban park, people using it, community space",
      shortDesc: "Shaded water fountains",
      fullDesc: "Installation of shaded water fountains and refill stations to provide both direct cooling through access to water and indirect cooling through shade provision.",
      materials: "Water fountain unit, shade canopy, stainless steel frame, roofing material, concrete pad, plumbing pipes, copper or PVC fittings, electrical wiring",
      benefits: "Direct comfort, reduces health risks, encourages outdoor use, social gathering",
      when: "Install before high-temperature seasons",
      cost: "Low", 
      cool: "10C",
      water: "Low",
      time: "Short"
    },
    { 
      id: 6,
      image: "/interventions/intervention_6.png",
      name: "Permeable Paving", 
      cat: "Water", 
      icon: "🏗️",
      imagePrompt: "permeable paving pavers in urban area, water infiltration, sustainable sidewalk, professional photo",
      shortDesc: "Porous pavement materials",
      fullDesc: "Installation of porous paving materials that allow water infiltration, reducing surface runoff while enabling subsurface water retention and evaporative cooling.",
      materials: "Porous asphalt, permeable concrete pavers, gravel base layer, crushed stone, geotextile membrane, sand bed, drainage pipes, PVC underdrain",
      benefits: "Reduces flooding, improves drainage, groundwater recharge, long-term cooling",
      when: "Install during rainy season",
      cost: "High", 
      cool: "30C",
      water: "Medium",
      time: "Long-term"
    },
    { 
      id: 7,
      image: "/interventions/intervention_7.png",
      name: "Solar-Powered Shaded Fan Station", 
      cat: "Air", 
      icon: "☀️",
      imagePrompt: "solar powered fan station with shade in urban plaza, clean energy, people enjoying shade, sunny day",
      shortDesc: "Solar powered fans with shade",
      fullDesc: "Solar-powered fans installed within shaded structures to provide both direct shade and air circulation for increased evaporative cooling around the body.",
      materials: "Solar panels, rechargeable battery, fan motor, shade structure frame, brackets, electrical wiring, inverter, charge controller",
      benefits: "Solar powered, improves comfort, no water, low maintenance",
      when: "Install where solar access is unobstructed",
      cost: "Med", 
      cool: "22C",
      water: "None",
      time: "Short-Medium"
    },
    { 
      id: 8,
      image: "/interventions/intervention_8.png",
      name: "Drip Irrigation for Existing Greenery", 
      cat: "Water", 
      icon: "💦",
      imagePrompt: "drip irrigation system watering plants, urban garden, water efficient, close-up photography",
      shortDesc: "Efficient watering systems",
      fullDesc: "Installation of drip irrigation systems to efficiently water existing vegetation, ensuring sustained evapotranspiration cooling.",
      materials: "PVC main line, drip tubing, drippers/emitters, connectors, timers, filters, pressure regulators, stakes, mulch",
      benefits: "Maximizes plant cooling, reduces water waste, improves plant health, low maintenance",
      when: "Install before dry season",
      cost: "Low", 
      cool: "2C",
      water: "Low",
      time: "Long-term"
    },
    { 
      id: 9,
      image: "/interventions/intervention_9.png",
      name: "Bamboo / Low-Cost Pergola", 
      cat: "Shade", 
      icon: "🎋",
      imagePrompt: "bamboo pergola shade structure in urban plaza, sustainable materials, dappled shade, architectural photo",
      shortDesc: "Low cost shade structures",
      fullDesc: "Construction of lightweight shade structures using bamboo or other affordable materials to provide quick shade with low capital investment.",
      materials: "Bamboo poles, wood beams, nails, screws, bolts, wood preservative, rafters, cross beams, roofing material",
      benefits: "Very low cost, quick installation, can be vegetated, sustainable material",
      when: "Build before hot season",
      cost: "Low", 
      cool: "43C",
      water: "None",
      time: "Short-Medium"
    },
    { 
      id: 10,
      image: "/interventions/intervention_10.png",
      name: "Portable Misting Fan", 
      cat: "Water", 
      icon: "💨",
      imagePrompt: "portable misting fan cooling people in hot urban area, misty spray, outdoor event, summer",
      shortDesc: "Portable misting and air",
      fullDesc: "Combination of water misting and air circulation in a single portable unit for immediate personal and microclimate cooling.",
      materials: "Fan motor, misting nozzles, water pump, plastic housing, water reservoir, electrical motor, hose, brackets",
      benefits: "Portable, rapid cooling, human comfort focused, low installation cost",
      when: "Deploy during peak heat hours",
      cost: "Low", 
      cool: "36C",
      water: "Medium",
      time: "Short"
    },
    { 
      id: 11,
      image: "/interventions/intervention_11.png",
      name: "Extensive Green Roof", 
      cat: "Green", 
      icon: "🏢",
      imagePrompt: "green roof on building with low growing plants sedums, urban rooftop garden, environmental design",
      shortDesc: "Vegetation on building roofs",
      fullDesc: "Installation of shallow-growing vegetation on building roofs to insulate, reduce heat absorption, and provide evapotranspiration cooling.",
      materials: "Waterproof membrane, root barrier, drainage layer, filter fabric, growing medium, low-growing plants (sedums), gravel, edging",
      benefits: "30-40C reduction, extends roof life, creates habitat, improves stormwater",
      when: "Plan installation before monsoon",
      cost: "High", 
      cool: "37C",
      water: "Medium",
      time: "Long-term"
    },
    { 
      id: 12,
      image: "/interventions/intervention_12.png",
      name: "Temporary Planted / Turf Modules", 
      cat: "Green", 
      icon: "🧵",
      imagePrompt: "portable green turf modules temporary installation, flexible green space, event setup, urban greening",
      shortDesc: "Portable planted modules",
      fullDesc: "Deployment of portable green modules (grass mats, planters) for quick vegetation-based cooling in temporary or flexible locations.",
      materials: "Pre-grown grass mats, soil, biodegradable backing, plastic or wooden planters, compost, fertilizer, wooden pallets",
      benefits: "Rapid deployment, flexible use, no permanent install, can be moved",
      when: "Deploy at start of hot season",
      cost: "Med", 
      cool: "19C",
      water: "Medium",
      time: "Short-Medium"
    },
    { 
      id: 13,
      image: "/interventions/intervention_13.png",
      name: "Micro-Spray Arch / Cooling Portal", 
      cat: "Water", 
      icon: "🌈",
      imagePrompt: "overhead micro spray cooling arch portal, people walking through mist, refreshing urban installation",
      shortDesc: "Overhead misting system",
      fullDesc: "Installation of overhead micro-spray systems creating fine mist arches that people walk under for direct evaporative cooling.",
      materials: "Stainless steel pipes, micro spray nozzles, water pump, pressure regulator, water supply line, electrical outlet, brackets, concrete base",
      benefits: "Direct cooling sensation, low water usage, improves microclimate, refreshing",
      when: "Operate during peak heat hours",
      cost: "Low", 
      cool: "37C",
      water: "Medium",
      time: "Short"
    },
    { 
      id: 14,
      image: "/interventions/intervention_14.png",
      name: "Climbing Plants on Trellis", 
      cat: "Green", 
      icon: "🌿",
      imagePrompt: "climbing ivy vines on wooden trellis, green wall facade, urban greening, natural shade",
      shortDesc: "Living shade walls",
      fullDesc: "Installation of trellises with climbing vegetation to create living shade walls that cool through leaf transpiration and shading.",
      materials: "Wood or metal trellis, climbing plant species, soil, compost, fertilizer, plant ties, nails, wood preservative, mulch",
      benefits: "Green walls, structure insulation, improves air quality, low cost",
      when: "Plant at start of growing season",
      cost: "Low", 
      cool: "18C",
      water: "Medium",
      time: "Medium"
    },
    { 
      id: 15,
      image: "/interventions/intervention_15.png",
      name: "Cool Pavement Coating", 
      cat: "Reflective", 
      icon: "✨",
      imagePrompt: "cool reflective pavement coating application, shiny surface, thermal imaging showing cooler temperature",
      shortDesc: "Advanced reflective coating",
      fullDesc: "Advanced reflective coatings formulated to maintain high solar reflectance over time, reducing pavement heat absorption.",
      materials: "Acrylic or polyurethane base, ceramic beads, reflective pigments, UV stabilizers, silica particles, binder, primer, sealant",
      benefits: "Better durability, maintains reflectivity, reduces degradation, long-lasting",
      when: "Apply in dry season",
      cost: "Med", 
      cool: "46C",
      water: "None",
      time: "Medium"
    },
    { 
      id: 16,
      image: "/interventions/intervention_16.png",
      name: "Tree Pit Enlargement / Soil Decompaction", 
      cat: "Nature", 
      icon: "🌱",
      imagePrompt: "enlarged tree pit with improved soil, mulch, healthy tree roots, urban forestry, sustainable practice",
      shortDesc: "Better soil for trees",
      fullDesc: "Expansion and improvement of tree planting pits with better soil and drainage to support healthier, more vigorous tree growth and water uptake.",
      materials: "Loam soil, compost, mulch, peat moss, perlite, gravel for drainage, root barrier, tree guards, mycorrhizae",
      benefits: "Improves tree health, increases cooling, reduces mortality, better infiltration",
      when: "Perform during dormant season",
      cost: "Low", 
      cool: "14C",
      water: "Medium",
      time: "Long-term"
    },
    { 
      id: 17,
      image: "/interventions/intervention_17.png",
      name: "Movable Shade Planters", 
      cat: "Green", 
      icon: "🪴",
      imagePrompt: "large movable planter with trees on wheels, flexible urban gardening, repositionable shade, modern design",
      shortDesc: "Portable shade plants",
      fullDesc: "Portable large planter containers with shade-providing vegetation that can be repositioned based on seasonal or operational needs.",
      materials: "Large plastic or wooden containers, soil, plants, casters/wheels, drainage holes, saucers, mulch, compost",
      benefits: "Flexible deployment, vegetation cooling, easy maintenance, modular, scalable",
      when: "Position based on sun patterns",
      cost: "Low", 
      cool: "17C",
      water: "Medium",
      time: "Short-Medium"
    },
    { 
      id: 18,
      image: "/interventions/intervention_18.png",
      name: "Reused-Fabric Temporary Shade", 
      cat: "Shade", 
      icon: "♻️",
      imagePrompt: "recycled fabric temporary shade structure, circular economy, sustainable materials, event setup",
      shortDesc: "Recycled material shade",
      fullDesc: "Deployment of reclaimed or recycled fabric materials as temporary shade solutions for cost and sustainability.",
      materials: "Recycled tarps, old sails, textile waste, rope, cables, temporary posts, grommets, fasteners, snap hooks",
      benefits: "Very low cost, sustainable, circular economy, quick deployment, good cooling",
      when: "Deploy during hot season",
      cost: "Very Low", 
      cool: "41C",
      water: "None",
      time: "Short"
    },
    { 
      id: 19,
      image: "/interventions/intervention_19.png",
      name: "Low-Pressure Misting Line / Diffuser", 
      cat: "Water", 
      icon: "🌬️",
      imagePrompt: "overhead low pressure misting line diffuser, fine mist in urban plaza, cooling effect, refreshing",
      shortDesc: "Low pressure overhead mist",
      fullDesc: "Installation of overhead low-pressure perforated lines that create fine mist for ambient cooling through evaporation.",
      materials: "Polyethylene hose, brass nozzles, perforated tubing, water pump, timer, pressure regulator, brackets, water supply line",
      benefits: "Creates microclimate, water efficient, improves temperature, pleasant sensation",
      when: "Operate during peak heat hours",
      cost: "Low", 
      cool: "38C",
      water: "Medium",
      time: "Short"
    },
    { 
      id: 20,
      image: "/interventions/intervention_20.png",
      name: "Reflective-Top Shade Canopy", 
      cat: "Shade", 
      icon: "🏖️",
      imagePrompt: "modern shade canopy with reflective top surface, urban furniture, shiny metal, contemporary design",
      shortDesc: "Shade with reflective top",
      fullDesc: "Permanent or semi-permanent structures with reflective upper surfaces that provide shade while bouncing heat away from below.",
      materials: "Steel or aluminum frame, reflective coating/paint, bolts and fasteners, posts, concrete footings, roof membrane, gutters",
      benefits: "Durable solution, reflects heat, aesthetic value, weather protection",
      when: "Install year-round",
      cost: "Med", 
      cool: "43C",
      water: "None",
      time: "Short-Medium"
    },
    { 
      id: 21,
      image: "/interventions/intervention_21.png",
      name: "Timed Sprinkler / Pavement Pre-wetting", 
      cat: "Water", 
      icon: "💦",
      imagePrompt: "automated timed sprinkler system cooling urban pavement, water spray, smart irrigation controller",
      shortDesc: "Scheduled water spray cooling",
      fullDesc: "Scheduled water spraying on pavement surfaces to cool through evaporation, particularly effective during peak heat hours.",
      materials: "Sprinkler heads, water supply pipes, timer controller, pressure valve, main water line connection, nozzles, electrical outlet",
      benefits: "Immediate cooling, can be automated, works in dry climates, quick deployment",
      when: "Activate during peak heat (10am-4pm)",
      cost: "Low", 
      cool: "19C",
      water: "High",
      time: "Short"
    },
    { 
      id: 22,
      image: "/interventions/intervention_22.png",
      name: "Movable Shade Planters with Mixed Vegetation", 
      cat: "Green", 
      icon: "🌳",
      imagePrompt: "large movable planter with mixed trees shrubs herbs, diverse vegetation, flexible landscaping, urban gardening",
      shortDesc: "Mixed vegetation movable units",
      fullDesc: "Portable planters with diverse plant species including small trees, shrubs, and herbs for multi-layered shade and cooling.",
      materials: "Large containers (100+ liters), mixed soil blend, trees/shrubs/herbs, fertilizer, mulch, caster wheels, drainage system",
      benefits: "Multi-layered cooling, flexible design, improved aesthetics, biodiversity",
      when: "Deploy seasonally",
      cost: "Med", 
      cool: "25C",
      water: "High",
      time: "Medium"
    },
    { 
      id: 23,
      image: "/interventions/intervention_23.png",
      name: "Water-Sensitive Permeable Pavers with Native Plants", 
      cat: "Water", 
      icon: "🌱",
      imagePrompt: "permeable pavers with native plants integrated, eco-friendly paving, sustainable urban design, water management",
      shortDesc: "Eco-pavers with vegetation",
      fullDesc: "Specialized permeable pavers integrated with native plant species that absorb water and provide cooling through evapotranspiration.",
      materials: "Permeable concrete pavers, soil bed, native low-growing plants, gravel, geotextile, drainage aggregate, plant propagules",
      benefits: "Combines water management with vegetation, improved aesthetics, biodiversity, long-term cooling",
      when: "Install before rainy season",
      cost: "High", 
      cool: "35C",
      water: "Medium",
      time: "Long-term"
    },
    { 
      id: 24,
      image: "/interventions/intervention_24.png",
      name: "Modular Green Wall System", 
      cat: "Green", 
      icon: "🏢",
      imagePrompt: "modular green wall system on building facade, vertical gardening, living wall, urban greening, environmental design",
      shortDesc: "Vertical green system",
      fullDesc: "Modular green wall system using vertical panels with plants that can be installed on building facades or free-standing structures for immediate cooling.",
      materials: "Modular panels, irrigation drip system, water reservoir, soil/growing medium, plants, brackets, fertilizer system, monitoring sensors",
      benefits: "Vertical cooling, space efficient, improves air quality, creates habitat, modern aesthetics",
      when: "Install year-round",
      cost: "High", 
      cool: "32C",
      water: "High",
      time: "Short-Medium"
    }
  ];

  const categories = Array.from(new Set(interventions.map(i => i.cat))).sort();

  const filtered = interventions.filter(i => {
    const matchCat = !category || i.cat === category;
    const matchSearch = !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.materials.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const getImage = (intervention) => {
    return intervention.image;
  };

  return (
    <div className="min-h-screen bg-teal-900">
      <div className="w-full">
        
        {/* Header */}
        <div className="p-8 border-b border-teal-700 bg-teal-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-5xl font-bold text-white mb-2">Urban Cooling Infrastructure Grid</h1>
                <p className="text-gray-300">24 Evidence-Based Interventions</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setView("grid")}
                  className={`px-6 py-2 rounded font-semibold transition-all ${view === "grid" ? "bg-lime-500 text-teal-900" : "bg-teal-700 text-gray-300 hover:bg-teal-600"}`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setView("expanded")}
                  className={`px-6 py-2 rounded font-semibold transition-all ${view === "expanded" ? "bg-lime-500 text-teal-900" : "bg-teal-700 text-gray-300 hover:bg-teal-600"}`}
                >
                  Details
                </button>
              </div>
            </div>

            <input
              type="text"
              placeholder="Search interventions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 bg-teal-700 text-white rounded mb-4 border border-teal-600 placeholder-gray-500"
            />

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory(null)}
                className={`px-4 py-2 rounded text-sm font-semibold transition-all ${!category ? "bg-lime-500 text-teal-900" : "bg-teal-700 text-gray-300 hover:bg-teal-600"}`}
              >
                All ({interventions.length})
              </button>
              {categories.map(c => {
                const count = interventions.filter(i => i.cat === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-4 py-2 rounded text-sm font-semibold transition-all ${category === c ? "bg-lime-500 text-teal-900" : "bg-teal-700 text-gray-300 hover:bg-teal-600"}`}
                  >
                    {c} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grid View */}
        {view === "grid" && (
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              <div className="mb-6 text-gray-300 font-semibold">
                Showing {filtered.length} of {interventions.length}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filtered.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                  >
                    <img 
                      src={getImage(item)} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:brightness-75 transition-all duration-300"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="text-white font-bold text-sm leading-tight mb-2">{item.name}</div>
                      <p className="text-gray-200 text-xs mb-3 line-clamp-2">{item.shortDesc}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-semibold">{item.cat}</span>
                        <span className="bg-lime-500 text-teal-900 px-2 py-0.5 rounded text-xs font-bold">#{item.id}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="bg-black/40 p-2 rounded text-center">
                          <div className="text-gray-300">Cost</div>
                          <div className="text-lime-300 font-bold">{item.cost}</div>
                        </div>
                        <div className="bg-black/40 p-2 rounded text-center">
                          <div className="text-gray-300">Cooling</div>
                          <div className="text-lime-300 font-bold text-xs">{item.cool}</div>
                        </div>
                        <div className="bg-black/40 p-2 rounded text-center">
                          <div className="text-gray-300">Water</div>
                          <div className="text-lime-300 font-bold text-xs">{item.water}</div>
                        </div>
                      </div>
                      <div className="text-2xl mt-2">{item.icon}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {expanded && filtered.find(i => i.id === expanded) && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mt-8 bg-teal-800 border border-lime-500 rounded-lg p-8"
                >
                  {(() => {
                    const item = filtered.find(i => i.id === expanded);
                    return (
                      <div className="space-y-6">
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-5xl">{item.icon}</span>
                              <div>
                                <h2 className="text-3xl font-bold text-white">{item.name}</h2>
                                <p className="text-gray-300">{item.shortDesc}</p>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => setExpanded(null)}
                            className="text-gray-400 hover:text-white text-2xl"
                          >
                            ✕
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-lime-400 font-bold uppercase text-sm mb-2">Full Description</h3>
                            <p className="text-gray-200 leading-relaxed">{item.fullDesc}</p>
                          </div>
                          <div>
                            <h3 className="text-lime-400 font-bold uppercase text-sm mb-2">Benefits</h3>
                            <p className="text-gray-200">{item.benefits}</p>
                          </div>
                        </div>

                        <div className="bg-teal-700 p-4 rounded">
                          <h3 className="text-lime-400 font-bold uppercase text-sm mb-2">Materials Used</h3>
                          <p className="text-gray-200 text-sm">{item.materials}</p>
                        </div>

                        <div>
                          <h3 className="text-lime-400 font-bold uppercase text-sm mb-2">When to Use</h3>
                          <p className="text-gray-200">{item.when}</p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pt-4 border-t border-teal-600">
                          <div className="bg-teal-700 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Cost</div>
                            <div className="text-lime-400 font-bold">{item.cost}</div>
                          </div>
                          <div className="bg-teal-700 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Cooling</div>
                            <div className="text-lime-400 font-bold">{item.cool}</div>
                          </div>
                          <div className="bg-teal-700 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Water</div>
                            <div className="text-lime-400 font-bold text-sm">{item.water}</div>
                          </div>
                          <div className="bg-teal-700 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Timeline</div>
                            <div className="text-lime-400 font-bold text-sm">{item.time}</div>
                          </div>
                          <div className="bg-teal-700 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">ID</div>
                            <div className="text-lime-400 font-bold text-sm">#{item.id}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              )}

              {filtered.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">No interventions found. Try a different search or filter.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Details View */}
        {view === "expanded" && (
          <div className="p-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6 text-gray-300 font-semibold">
                Showing {filtered.length} of {interventions.length}
              </div>

              <div className="space-y-4">
                {filtered.map((item) => (
                  <div key={item.id} className="border border-teal-600 bg-teal-800 rounded-lg overflow-hidden hover:border-lime-400 transition-all">
                    <button
                      onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                      className="w-full px-6 py-4 text-left flex justify-between items-start hover:bg-teal-750 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-3xl">{item.icon}</span>
                          <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold">{item.cat}</span>
                          <span className="text-gray-500 text-xs">#{item.id}</span>
                        </div>
                        <h3 className="text-white font-bold text-lg">{item.name}</h3>
                        <p className="text-gray-400 text-sm mt-1">{item.shortDesc}</p>
                      </div>
                      <div className="text-right ml-4">
                        <span className="text-lime-400 text-2xl font-bold">{expanded === item.id ? "▲" : "▼"}</span>
                      </div>
                    </button>

                    {expanded === item.id && (
                      <div className="border-t border-teal-600 bg-teal-700 px-6 py-6 space-y-4">
                        <div className="relative w-full h-80 bg-teal-600 rounded overflow-hidden">
                          <img 
                            src={getImage(item)} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div>
                          <h4 className="text-lime-400 font-bold uppercase text-sm mb-2">Full Description</h4>
                          <p className="text-gray-200 leading-relaxed">{item.fullDesc}</p>
                        </div>

                        <div className="bg-teal-600 p-4 rounded">
                          <h4 className="text-lime-400 font-bold uppercase text-sm mb-2">Materials Used</h4>
                          <p className="text-gray-200 text-sm">{item.materials}</p>
                        </div>

                        <div>
                          <h4 className="text-lime-400 font-bold uppercase text-sm mb-2">Benefits</h4>
                          <p className="text-gray-200">{item.benefits}</p>
                        </div>

                        <div>
                          <h4 className="text-lime-400 font-bold uppercase text-sm mb-2">When to Use</h4>
                          <p className="text-gray-200">{item.when}</p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pt-4 border-t border-teal-600">
                          <div className="bg-teal-600 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Cost</div>
                            <div className="text-lime-400 font-bold">{item.cost}</div>
                          </div>
                          <div className="bg-teal-600 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Cooling</div>
                            <div className="text-lime-400 font-bold">{item.cool}</div>
                          </div>
                          <div className="bg-teal-600 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Water</div>
                            <div className="text-lime-400 font-bold text-sm">{item.water}</div>
                          </div>
                          <div className="bg-teal-600 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">Timeline</div>
                            <div className="text-lime-400 font-bold text-sm">{item.time}</div>
                          </div>
                          <div className="bg-teal-600 p-3 rounded text-center">
                            <div className="text-xs text-gray-400 uppercase font-bold mb-1">ID</div>
                            <div className="text-lime-400 font-bold text-sm">#{item.id}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">No interventions found. Try a different search or filter.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

