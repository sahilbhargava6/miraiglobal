const MIRAI_PRODUCTS = {
  "nylon-pa6": {
    name: "Nylon PA 6",
    family: "Polyamide",
    image: "assets/site-images/polymer-nylon-natural.png",
    summary: "A balanced polyamide compound for strong, tough, and reliable engineering components.",
    description: "Nylon PA 6 compounds are suitable for applications that need good mechanical strength, abrasion resistance, toughness, and stable processing. Mirai can customize PA 6 grades based on color, filler loading, stiffness, and end-use performance.",
    features: ["Good toughness and strength", "Suitable for injection molding", "Custom colors and property packages", "Available with reinforcement options"],
    applications: ["Automotive components", "Electrical parts", "Industrial molded components", "Household product parts"]
  },
  "nylon-pa66": {
    name: "Nylon PA 6,6",
    family: "Polyamide",
    image: "assets/site-images/polymer-nylon-natural.png",
    summary: "High-performance polyamide compound for strength, heat resistance, and demanding applications.",
    description: "Nylon PA 6,6 compounds are developed for parts requiring higher thermal performance, strength, and dimensional control. Grades can be tuned for reinforced, flame-retardant, or application-specific needs.",
    features: ["High mechanical strength", "Improved heat resistance", "Reliable dimensional stability", "Custom reinforcement possible"],
    applications: ["Automotive under-hood parts", "Electrical connectors", "Engineering housings", "Industrial components"]
  },
  "pa-gf": {
    name: "PA Glass Fiber Grades",
    family: "Polyamide",
    image: "assets/site-images/polymer-glass-filled.png",
    summary: "PA6/PA66 glass fiber reinforced compounds from GF10% to GF50%.",
    description: "Mirai develops glass fiber reinforced polyamide compounds where stiffness, strength, heat resistance, and dimensional stability are critical. Grades can be supplied from GF10% to GF50% based on application needs.",
    features: ["GF10% to GF50% reinforcement", "Higher stiffness and load bearing", "Better dimensional control", "Application-specific formulation"],
    applications: ["Automotive structural parts", "Electrical brackets", "Mechanical components", "Appliance parts"]
  },
  "pbt-general": {
    name: "PBT General Purpose",
    family: "PBT",
    image: "assets/site-images/polymer-pbt-natural.png",
    summary: "General-purpose PBT compound for reliable molding and engineering performance.",
    description: "PBT general-purpose grades are suited for electrical, appliance, and molded engineering parts where process consistency and stable properties are required.",
    features: ["Reliable processing", "Good dimensional behavior", "Electrical application suitability", "Custom color support"],
    applications: ["Switchgear parts", "Electrical housings", "Appliance components", "Industrial molded parts"]
  },
  "pbt-glass-filled": {
    name: "PBT Glass Filled",
    family: "PBT",
    image: "assets/site-images/polymer-glass-filled.png",
    summary: "Glass-filled PBT for stiffness, strength, and dimensional stability.",
    description: "Glass-filled PBT compounds are engineered for components that need stiffness, lower deformation, and stable performance in electrical and industrial applications.",
    features: ["Improved stiffness", "Dimensional stability", "Suitable for precision parts", "Custom reinforcement levels"],
    applications: ["Connectors", "Electrical bobbins", "Automotive parts", "Appliance components"]
  },
  "pbt-fr": {
    name: "PBT Flame Retardant",
    family: "PBT",
    image: "assets/site-images/polymer-fr-black.png",
    summary: "Flame-retardant PBT compounds for safety-focused electrical and electronic parts.",
    description: "PBT FR grades are developed for applications requiring flame resistance along with stable molding and consistent batch quality.",
    features: ["Flame-retardant performance", "Electrical insulation support", "Consistent processing", "Application-led customization"],
    applications: ["Electrical components", "Electronic housings", "Connector systems", "Home appliance parts"]
  },
  "pbt-impact": {
    name: "PBT Impact Modified",
    family: "PBT",
    image: "assets/site-images/polymer-abs-impact.png",
    summary: "Impact-modified PBT for tougher molded parts.",
    description: "Impact-modified PBT compounds are designed when parts need improved toughness without losing the processing and dimensional advantages of PBT.",
    features: ["Improved toughness", "Good moldability", "Balanced mechanical properties", "Custom color options"],
    applications: ["Appliance parts", "Automotive components", "Electrical covers", "Industrial housings"]
  },
  "pbt-pc": {
    name: "PBT + PC",
    family: "PBT",
    image: "assets/site-images/polymer-pc-blend.png",
    summary: "PBT and polycarbonate blend for balanced heat, toughness, and dimensional behavior.",
    description: "PBT + PC blends combine useful properties of both resin families for applications that need a balanced performance profile.",
    features: ["Balanced toughness and rigidity", "Good dimensional behavior", "Heat performance support", "Custom grade development"],
    applications: ["Automotive trims", "Electrical enclosures", "Appliance parts", "Industrial components"]
  },
  "abs-high-impact": {
    name: "ABS High Impact",
    family: "ABS",
    image: "assets/site-images/polymer-abs-impact.png",
    summary: "High-impact ABS for durable molded components.",
    description: "High-impact ABS compounds are used where toughness, surface finish, and reliable molding are important for customer-facing or functional plastic parts.",
    features: ["High impact strength", "Good surface finish", "Easy processing", "Custom color matching"],
    applications: ["Automotive trims", "Home appliance panels", "Consumer housings", "Furniture parts"]
  },
  "abs-general": {
    name: "ABS General Purpose",
    family: "ABS",
    image: "assets/site-images/polymer-abs-impact.png",
    summary: "General-purpose ABS for clean molding and everyday components.",
    description: "General-purpose ABS compounds are suitable for components needing balanced toughness, finish, and process reliability.",
    features: ["Balanced performance", "Good processability", "Smooth finish", "Color customization"],
    applications: ["Household products", "Appliance parts", "Consumer goods", "Molded enclosures"]
  },
  "abs-heat-retardant": {
    name: "ABS Heat Retardant",
    family: "ABS",
    image: "assets/site-images/polymer-fr-black.png",
    summary: "Heat-retardant ABS for applications exposed to elevated temperatures.",
    description: "ABS heat-retardant grades are developed where standard ABS needs improved thermal behavior for practical application conditions.",
    features: ["Improved heat performance", "Good toughness", "Stable molding", "Application-specific tuning"],
    applications: ["Appliance parts", "Electrical covers", "Automotive interior parts", "Industrial housings"]
  },
  "abs-flame-resistant": {
    name: "ABS Flame Resistant",
    family: "ABS",
    image: "assets/site-images/polymer-fr-black.png",
    summary: "Flame-resistant ABS for safer molded applications.",
    description: "ABS flame-resistant compounds support applications where improved ignition resistance and reliable molding are needed.",
    features: ["Flame-resistant formulation", "Good surface finish", "Reliable processing", "Custom color development"],
    applications: ["Electrical housings", "Appliance components", "Electronic enclosures", "Industrial covers"]
  },
  "abs-glass-filled": {
    name: "ABS Glass-Filled",
    family: "ABS",
    image: "assets/site-images/polymer-glass-filled.png",
    summary: "Glass-filled ABS for stiffness and reinforced performance.",
    description: "Glass-filled ABS is developed for applications requiring higher rigidity and structural strength while retaining ABS process benefits.",
    features: ["Higher stiffness", "Better structural performance", "Stable molding", "Reinforcement customization"],
    applications: ["Automotive parts", "Furniture components", "Industrial molded parts", "Appliance structures"]
  },
  "pc-abs": {
    name: "PC + ABS",
    family: "Polycarbonate",
    image: "assets/site-images/polymer-pc-blend.png",
    summary: "PC/ABS blend for impact strength, heat performance, and good finish.",
    description: "PC + ABS compounds combine the toughness of polycarbonate with ABS processability and surface quality for demanding molded parts.",
    features: ["High impact performance", "Good surface finish", "Heat resistance support", "Custom color options"],
    applications: ["Automotive interior parts", "Electronics housings", "Appliance parts", "Consumer products"]
  },
  "pc-pbt": {
    name: "PC + PBT",
    family: "Polycarbonate",
    image: "assets/site-images/polymer-pc-blend.png",
    summary: "PC/PBT blend for toughness, heat resistance, and dimensional control.",
    description: "PC + PBT compounds are useful where balanced mechanical behavior, heat performance, and dimensional control are required.",
    features: ["Balanced toughness", "Dimensional stability", "Heat performance support", "Engineering application fit"],
    applications: ["Automotive components", "Electrical housings", "Industrial parts", "Appliance components"]
  },
  "pc-fr": {
    name: "PC FR",
    family: "Polycarbonate",
    image: "assets/site-images/polymer-fr-black.png",
    summary: "Flame-retardant polycarbonate compound for safety-focused components.",
    description: "PC FR grades are developed for components needing flame-retardant behavior along with the strength and toughness of polycarbonate.",
    features: ["Flame-retardant grade", "High toughness", "Heat resistance", "Electrical and electronics suitability"],
    applications: ["Electrical housings", "Electronic components", "Safety-focused covers", "Appliance parts"]
  },
  "san": {
    name: "SAN",
    family: "Polycarbonate",
    image: "assets/site-images/polymer-pc-blend.png",
    summary: "SAN compounds for rigidity, clean molding, and application-specific finish.",
    description: "SAN compounds can be used where rigidity, dimensional behavior, and a clean molded finish are important.",
    features: ["Good rigidity", "Clean molding", "Application-specific color", "Consistent batch quality"],
    applications: ["Household products", "Appliance components", "Consumer goods", "Industrial molded parts"]
  },
  "pc-glass-filled": {
    name: "PC Glass Filled",
    family: "Polycarbonate",
    image: "assets/site-images/polymer-glass-filled.png",
    summary: "Glass-filled polycarbonate for strength and dimensional stability.",
    description: "Glass-filled PC compounds are designed for applications requiring higher stiffness, strength, and controlled dimensional behavior.",
    features: ["Reinforced stiffness", "Dimensional control", "High strength", "Application-led formulation"],
    applications: ["Electrical parts", "Industrial components", "Automotive parts", "Structural housings"]
  },
  "pc-flame-retardant": {
    name: "PC Flame Retardant",
    family: "Polycarbonate",
    image: "assets/site-images/polymer-fr-black.png",
    summary: "Flame-retardant PC solutions for electrical and electronics applications.",
    description: "PC flame-retardant compounds are developed for safe, durable, and high-performance molded parts.",
    features: ["Flame-retardant performance", "Strong impact properties", "Heat resistance", "Custom color support"],
    applications: ["Electrical enclosures", "Electronic parts", "Appliance housings", "Industrial covers"]
  },
  "pp-talc-filled": {
    name: "PP Talc-Filled",
    family: "Polypropylene",
    image: "assets/site-images/polymer-pp-teal.png",
    summary: "Talc-filled PP for stiffness, controlled shrinkage, and cost-effective molded parts.",
    description: "PP talc-filled compounds are used where parts need stiffness, dimensional control, and efficient processing.",
    features: ["Improved stiffness", "Controlled shrinkage", "Cost-effective performance", "Custom color options"],
    applications: ["Automotive parts", "Household products", "Furniture parts", "Appliance components"]
  },
  "pp-glass-filled": {
    name: "PP Glass-Filled",
    family: "Polypropylene",
    image: "assets/site-images/polymer-glass-filled.png",
    summary: "Glass-filled PP for strength and structural performance.",
    description: "PP glass-filled grades are developed for applications that need improved mechanical strength and reinforced performance.",
    features: ["Glass fiber reinforcement", "Higher strength", "Good stiffness", "Application-specific grades"],
    applications: ["Automotive components", "Industrial parts", "Furniture components", "Appliance structures"]
  },
  "pp-fr": {
    name: "PP FR",
    family: "Polypropylene",
    image: "assets/site-images/polymer-fr-black.png",
    summary: "Flame-retardant polypropylene compounds for safety-focused applications.",
    description: "PP FR compounds support applications requiring flame-retardant behavior while keeping polypropylene's processing advantages.",
    features: ["Flame-retardant grade", "Good processability", "Lightweight solution", "Custom property tuning"],
    applications: ["Electrical parts", "Industrial components", "Appliance housings", "Safety-focused molded parts"]
  },
  "pp-uv": {
    name: "UV-Stabilized PP",
    family: "Polypropylene",
    image: "assets/site-images/polymer-pp-teal.png",
    summary: "UV-stabilized PP for sunlight and outdoor exposure.",
    description: "UV-stabilized PP compounds are designed for components exposed to sunlight or outdoor conditions where better weathering support is needed.",
    features: ["UV stabilization", "Outdoor application support", "Custom color matching", "Good molding performance"],
    applications: ["Outdoor furniture", "Automotive exterior parts", "Household products", "Industrial outdoor parts"]
  },
  "custom-colour": {
    name: "Customized Colour Solutions",
    family: "Custom",
    image: "assets/site-images/polymer-custom-colour.png",
    summary: "Color-matched polymer compounds developed against customer standards.",
    description: "Mirai offers customized colour solutions using controlled matching and testing to support consistent appearance in customer parts.",
    features: ["Color matching support", "Batch consistency", "Spectrophotometer checks", "Multiple base polymers"],
    applications: ["Visible automotive parts", "Appliance panels", "Consumer products", "Furniture components"]
  },
  "tailor-made": {
    name: "Tailor-Made Engineering Compounds",
    family: "Custom",
    image: "assets/site-images/polymer-custom-colour.png",
    summary: "Customized engineering compounds built around exact application requirements.",
    description: "Tailor-made compounds can be developed around specific requirements such as glass fiber loading, flame retardancy, UV stability, impact performance, color, and processing behavior.",
    features: ["Application-specific formulation", "Custom filler and additive packages", "Trial and approval support", "Scale-up to mass production"],
    applications: ["Automotive", "Electrical and electronics", "Healthcare", "Household and furniture products"]
  }
};
