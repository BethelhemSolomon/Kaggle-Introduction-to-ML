'use client';
import { Card, CardContent } from './ui/card';
import {
  CalendarFold,
  Droplets,
  Target,
  Globe,
  BookOpen,
  Cloud,
  CloudRain, Sun, Users, Droplet, Cpu, Leaf, Smartphone, Zap, Network 
} from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./ui/accordion";

export function AboutPage() {
 
const aboutConference = `
Water is an essential resource for Africa's sustainable development. Rapid population growth, climate change, and economic expansion are placing unprecedented pressure on the continent's water resources. Effective water management is now critical to ensure food and energy security, mitigate conflicts, protect ecosystem health, and achieve the water-related Sustainable Development Goals (SDGs).

The first Africa Water Security Conference (AWS-2026) is organized by the Africa Centre of Excellence for Water Management (ACEWM) under the College of Natural and Computational Sciences, Addis Ababa University, and its partners. This conference will serve as a premier platform for scientists, engineers, practitioners, policymakers, and government officials from Africa and around the world to share knowledge, innovate solutions, and forge collaborations.

We expect over 500 participants to engage in discussions on technological and institutional solutions to current water resource challenges and to chart future pathways for sustainable water management in Africa, ensuring we "leave no one behind."

Water is at the heart of Africa’s development challenges and opportunities. The continent faces rapid population growth (expected to double by 2050), accelerated urbanization, and increasing climate variability that intensify stress on water and aquatic ecosystems. According to UN Water (2023), one in three Africans still lack access to safe drinking water, and the IPCC (2022) warns that climate-induced water insecurity could reduce agricultural yields by up to 20% by 2050 if no adaptive measures are taken.

At the same time, Africa is also a hub of innovation in decentralized water supply, community-led adaptation, and nature-based solutions. Building on Africa’s scientific capacity, the First Africa Water Security Conference (AWS-2026) will serve as a premier international platform to:
• Exchange cutting-edge scientific knowledge
• Co-develop innovative solutions for water security and aquatic ecosystem health
• Strengthen partnerships between science, policy, and practice
`;


const themes = [ 
  {
    title: "Water Security for Sustainable and Equitable Development",
    icon: CloudRain,
    description: [
      "Achieving water security—the reliable availability of an acceptable quantity and quality of water for health, livelihoods, ecosystems, and production—is a fundamental prerequisite for sustainable development. In Africa, this is not just a resource issue but a core determinant of poverty reduction, public health, gender equality, and economic resilience.",
      "This sub-theme moves beyond traditional water resources management to explore the intricate linkages between water security and the broader sustainable development agenda.",
      "We seek contributions that address how to build equitable, resilient, and inclusive water systems that can underpin sustainable societies and economies in the face of growing demand, climate variability, and global change. We welcome research, case studies, and analyses that provide insights into the measurement, governance, economics, and technological innovations critical for achieving water security for all."
    ],
    keyTopics: [
      "Measuring and Monitoring Water Security: Developing robust indicators, frameworks, and assessment tools to evaluate water security status at various scales (local, national, regional).",
      "Water as a Catalyst for SDGs: Analyzing the critical interlinkages between water security (SDG 6) and other goals, including zero hunger (SDG 2), good health (SDG 3), clean energy (SDG 7), and sustainable cities (SDG 11).",
      "Equity and Inclusion in Water Access: Addressing the challenges of ensuring water security for all, focusing on marginalized communities, gender dimensions, and pro-poor water service delivery.",
      "Economics of Water Security: Exploring financing mechanisms, valuation of water, and economic instruments to incentivize sustainable water use and attract investment in water infrastructure.",
      "Innovative Governance and Institutional Frameworks: Examining effective models for water governance that promote integrated decision-making, stakeholder participation, transparency, and conflict resolution.",
      "Technology and Innovation for Water Security: Harnessing the power of new technologies—such as remote sensing, AI, big data, smart water grids, and low-cost sensors—for improved water resources assessment, management, and delivery.",
      "Building Resilience: Strategies for enhancing the resilience of water systems and dependent communities to climatic shocks, economic disruptions, and other stressors.",
      "Mainstreaming Water Security in Development Planning: Approaches for integrating water security considerations into national and regional policies, poverty reduction strategies, and climate adaptation plans."
    ]
  },
  {
    title: "Climate Change and Water Security: Building Adaptive and Resilient Systems",
    icon: Sun,
    description: [
      "Climate change is fundamentally altering the global water cycle, exacerbating hydrological variability and amplifying extreme events. Africa, despite contributing minimally to global greenhouse gas emissions, faces disproportionate risks due to its high dependency on climate-sensitive sectors and limited adaptive capacity.",
      "This sub-theme addresses the critical intersection of climate change and water security, focusing on the development of robust strategies to mitigate vulnerabilities and enhance resilience.",
      "We seek contributions that advance scientific understanding, showcase innovative adaptation technologies, and promote effective governance frameworks to secure water resources in a changing climate, thereby safeguarding ecosystems, livelihoods, and economic stability."
    ],
    keyTopics: [
      "Climate Hydrology and Predictive Modeling: Improving the accuracy of climate projections, downscaling techniques, and hydrological models to forecast water availability, droughts, and floods under changing climate scenarios.",
      "Impacts on Water Resources Systems: Assessing the effects of climate change on surface water and groundwater recharge, lake levels, river flows, glacier melt, and water quality.",
      "Extreme Events Management: Developing early warning systems, preparedness plans, and response strategies for increasingly frequent and severe floods, droughts, and storms.",
      "Nature-Based Solutions (NbS) for Adaptation: Implementing and evaluating ecosystem-based approaches—such as wetland restoration, watershed management, and green infrastructure—for climate resilience, water regulation, and protection from climate-related hazards.",
      "Adaptation in Key Sectors: Designing and implementing climate-resilient water management practices for agriculture (irrigation), urban water supply, energy production (hydropower), and ecosystem conservation.",
      "Innovative Technologies for Water Security: Leveraging advancements in desalination, water recycling, efficient irrigation, atmospheric water harvesting, and remote sensing to bolster water security in data-scarce and vulnerable regions.",
      "Socio-Ecological Resilience: Understanding and enhancing the capacity of social and ecological systems to absorb climate shocks and adapt to long-term changes, with a focus on community-led initiatives and indigenous knowledge.",
      "Finance, Policy, and Governance for Adaptation: Creating enabling environments through climate-finance mechanisms, adaptive water governance structures, transboundary cooperation, and mainstreaming climate adaptation into national water policies and development planning."
    ]
  },
  {
    title: "Transboundary Water Resources: Fostering Cooperation, Peace, and Shared Prosperity",
    icon: Users,
    description: [
      "Over 60% of Africa's freshwater resources are found in transboundary river and lake basins, making cooperative management not merely an option but a necessity for regional water, food, and energy security.",
      "Effective governance of shared waters presents a unique challenge, often complicated by divergent national priorities, historical tensions, and climate change impacts. However, it also offers an unparalleled opportunity for dialogue, diplomatic engagement, and collaborative development that can serve as a catalyst for broader regional integration and peace.",
      "We seek contributions that analyze the dynamics of water diplomacy, benefit-sharing, institutional mechanisms, and data sharing. We welcome case studies of successful cooperation, research on financing transboundary infrastructure, and analyses of climate adaptation strategies in shared basins that highlight pathways to peace and shared prosperity."
    ],
    keyTopics: [
      "Water Diplomacy and Hydro-Politics: Analyzing negotiation processes, conflict prevention mechanisms, and the role of regional organizations and international law (e.g., UN Watercourses Convention) in facilitating cooperation.",
      "Benefit-Sharing Approaches: Moving beyond volumetric water allocation to models that focus on optimizing and sharing the wide range of benefits derived from water use, such as energy production, agricultural output, and ecosystem services.",
      "Institutional Mechanisms for Cooperation: Evaluating the effectiveness of existing River Basin Organizations (RBOs), joint commissions, and other governance structures in managing shared water resources.",
      "Data and Information Sharing: Developing frameworks, technologies, and trust-building measures for the transparent exchange of hydrological, meteorological, and environmental data across borders.",
      "Financing Transboundary Water Infrastructure and Management: Exploring innovative investment models and cooperative financing mechanisms for joint projects like dams, irrigation schemes, and pollution control.",
      "Climate Change Adaptation in Transboundary Basins: Addressing the challenges of managing shared waters under climate uncertainty, including coordinating adaptation strategies and managing compounding risks of droughts and floods.",
      "Ecosystem-Centered Management in Transboundary Contexts: Developing cooperative frameworks for the protection of shared aquatic ecosystems, wetlands, and biodiversity.",
      "Stakeholder Engagement and Multi-Track Diplomacy: Examining the critical role of local communities, civil society, the private sector, and academia in supporting formal transboundary cooperation processes."
    ]
  },
  {
    title: "Water Pollution and Quality Management: Addressing Conventional and Emerging Contaminants",
    icon: Droplet,
    description: [
      "The integrity and safety of our water resources are under unprecedented threat from a complex mixture of pollutants, ranging from traditional pathogens and nutrients to increasingly prevalent industrial chemicals, pharmaceuticals, and microplastics.",
      "Effective water quality management is a cornerstone of public health, ecosystem vitality, and socioeconomic development.",
      "We seek contributions that move beyond conventional approaches to tackle both legacy issues and the frontier of emerging contaminants, ensuring water quality security for communities and ecosystems across Africa."
    ],
    keyTopics: [
      "Emerging Contaminants of Concern: Detection, fate, transport, and ecological and human health impacts of pharmaceuticals, personal care products, endocrine-disrupting chemicals, per- and polyfluoroalkyl substances (PFAS), and microplastics.",
      "Diffuse Pollution and Watershed Management: Strategies to monitor, model, and mitigate non-point source pollution from agricultural runoff (pesticides, fertilizers) and urban stormwater.",
      "Point Source Pollution and Industrial Wastewater: Advances in treatment technologies, effluent standards, and regulatory compliance for industrial and municipal discharges.",
      "Water Quality Monitoring and Sensing Technologies: Innovation in real-time sensors, biosensors, remote sensing, citizen science, and data analytics for water quality surveillance.",
      "Risk Assessment and Regulation: Developing science-based water quality guidelines, ecological and human health risk assessment frameworks, and policies for priority pollutants.",
      "Remediation and Treatment Technologies: Novel, cost-effective, and sustainable solutions for water and wastewater treatment, including green technologies, bioremediation, and advanced oxidation processes.",
      "Legacy Pollutants and Contaminated Site Management: Addressing historical contamination from mining, industrial sites, and inadequate waste disposal.",
      "Source Water Protection and Pollution Prevention: Implementing holistic catchment protection plans, polluter-pays principles, and circular economy approaches to minimize waste and pollution at the source."
    ]
  },
  {
    title: "Urban and Rural Water Security: Resilient Systems for Supply, Sanitation, and Resource Recovery",
    icon: Cpu,
    description: [
      "Africa’s rapid urbanization and population growth are placing immense strain on conventional water and sanitation systems, exacerbating water scarcity and public health challenges.",
      "Traditional linear models of 'abstract, use, dispose' are no longer viable. This sub-theme champions a paradigm shift towards integrated, resilient, and circular water management systems that are adaptive, efficient, and equitable.",
      "We seek contributions on innovative technologies, business models, and governance frameworks that can secure sustainable water supply and safely managed sanitation for both burgeoning cities and often-neglected rural communities, transforming wastewater from a waste product into a valuable resource for energy, nutrients, and water reuse."
    ],
    keyTopics: [
      "Resilient Water Supply Systems: Enhancing reliability through diversification of sources (e.g., rainwater harvesting, managed aquifer recharge, surface water), climate-resilient infrastructure, and smart water management technologies to reduce non-revenue water.",
      "Decentralized and Nature-Based Solutions: Implementing scalable, cost-effective systems for water and sanitation in peri-urban and rural areas, including constructed wetlands, packaged plants, and community-led management models.",
      "Circular Economy and Resource Recovery: Advanced technologies and processes for extracting energy (biogas), nutrients (phosphorus, nitrogen), and reclaimed water from wastewater for agricultural, industrial, and potable uses.",
      "Equitable Access and Inclusive Services: Designing pro-poor tariffs, gender-responsive sanitation solutions, and models for extending services to informal settlements and marginalized communities.",
      "Urban-Rural Water Linkages: Managing the water interdependencies and competing demands between urban centers and their surrounding rural hinterlands.",
      "Financing and Governance for Sustainable Services: Exploring innovative financing mechanisms, public-private partnerships, and regulatory reforms to attract investment and improve utility performance.",
      "Sanitation Safety Planning and Public Health: Implementing comprehensive risk-based management approaches for sanitation systems to protect human health from source to reuse or disposal.",
      "Climate Adaptation and Disaster Resilience: Hardening water and sanitation infrastructure against floods, droughts, and other climate-related shocks to ensure continuous service delivery."
    ]
  },
  {
    title: "Nature-Based Solutions for Water Security and Resilient Ecosystems",
    icon: Leaf,
    description: [
      "This sub-theme focuses on harnessing the power of natural and restored ecosystems to address critical water challenges in Africa.",
      "It moves beyond conventional engineering ('grey infrastructure') to explore how protecting, managing, and restoring ecosystems can provide sustainable, cost-effective, and adaptable solutions for improving water security, enhancing water quality, building climate resilience, and supporting biodiversity.",
      "We seek contributions that cover the scientific foundations, practical implementation, governance, and economic valuation of NbS, emphasizing their role in achieving sustainable development and community well-being."
    ],
    keyTopics: [
      "Wetlands as Natural Water Regulators: Exploring their role in natural water storage, flood attenuation, groundwater recharge, and dry-season flow maintenance.",
      "Wetlands for Water Purification: Utilizing the natural filtering capacity of wetlands to improve water quality by trapping sediments, absorbing excess nutrients (nitrogen, phosphorus), and breaking down pollutants.",
      "Water Quantity Management: Using ecosystems for water storage, recharge, and securing supply.",
      "Water Quality Improvement: Employing natural systems like wetlands and buffers to filter pollutants.",
      "Climate Adaptation: Leveraging ecosystems for flood control, drought mitigation, and disaster risk reduction.",
      "Implementation & Governance: Effective models for community-led projects, policies, and financing (e.g., Payments for Ecosystem Services).",
      "Monitoring & Business Cases: Tools for evaluating success and demonstrating the economic value of NbS compared to traditional infrastructure.",
      "Co-Benefits: Exploring synergies with biodiversity conservation, livelihood creation, and sustainable development.",
      "Integrating Wetlands into Basin-Scale Planning: Managing wetlands as critical components within broader watershed and river basin management strategies."
    ]
  },
  {
    title: "Digital and Smart Water Management: Leveraging Technology for a Water-Secure Africa",
    icon: Smartphone,
    description: [
      "The digital transformation of the water sector is revolutionizing how we monitor, manage, and govern water resources. From data acquisition to decision support, digital technologies offer unprecedented opportunities to enhance efficiency, improve service delivery, and build resilience across urban and rural settings.",
      "This sub-theme focuses on the application of cutting-edge digital tools—such as the Internet of Things (IoT), Artificial Intelligence (AI), big data analytics, and smart sensors—to solve Africa's pressing water security challenges.",
      "We seek contributions that demonstrate the practical implementation, benefits, and scalability of digital solutions for creating smarter, more responsive, and sustainable water systems."
    ],
    keyTopics: [
      "Smart Sensing and Real-Time Monitoring: Deploying networks of low-cost sensors, satellite remote sensing, and drone technology for real-time data collection on water quantity, quality, groundwater levels, and infrastructure performance.",
      "Data Analytics, AI, and Machine Learning: Utilizing advanced algorithms for forecasting water demand, predicting floods and droughts, detecting leaks and pollution events, and optimizing the operation of water distribution and treatment systems.",
      "Digital Water Infrastructure and IoT: Implementing smart meters, automated control systems, and digital twins for water and wastewater utilities to reduce non-revenue water, enhance operational efficiency, and improve asset management.",
      "Citizen Science and Crowd sourced Data: Engaging the public through mobile platforms and simple sensors to expand data collection, enhance monitoring coverage, and foster community awareness and participation in water management.",
      "Cyber security and Data Governance: Addressing the critical challenges of data privacy, security, interoperability, and the development of robust governance frameworks for the ethical use of water-related data.",
      "Decision Support Systems (DSS) for Water Governance: Developing integrated, user-friendly platforms that translate complex data into actionable insights for policymakers, water managers, and farmers for improved planning and crisis response.",
      "Bridging the Digital Divide: Strategies for building digital capacity, ensuring affordable connectivity, and developing context-appropriate technologies to ensure inclusive adoption of digital water solutions across Africa."
    ]
  },
  {
    title: "The Water-Energy Nexus: Integrated Management for Sustainable Development",
    icon: Zap,
    description: [
      "Water and energy are inextricably linked—energy production requires water, and water provisioning, treatment, and distribution require energy.",
      "This interdependence, known as the water-energy nexus, is particularly crucial in Africa, where economic growth is driving demand for both resources amidst increasing climate variability.",
      "Sustainable development demands integrated management that optimizes the use of both, minimizes trade-offs, and maximizes synergies."
    ],
    keyTopics: [
      "Hydropower in a Changing Climate: Assessing the impacts of climate change, sedimentation, and changing flow regimes on hydropower generation; optimizing multi-purpose reservoir operations for energy, water supply, and flood control.",
      "Energy for Water: Analyzing the energy footprint of water infrastructure, including abstraction, conveyance, treatment (especially for desalination and reuse), and distribution; promoting energy efficiency and renewable energy integration in the water sector.",
      "Water for Energy: Evaluating the water footprint of different energy technologies (e.g., thermal power plants, biofuels, hydropower, and cooling systems); developing strategies for water conservation and sustainable sourcing in the energy sector.",
      "Integrated Nexus Planning and Modeling: Developing tools and frameworks for joint water and energy resource planning at local, national, and transboundary scales to identify synergies and avoid conflicting policies.",
      "Circular Economy and Co-Management: Innovative solutions that recover energy (e.g., biogas from wastewater) and utilize treated wastewater for energy production (e.g., cooling), creating closed-loop systems.",
      "Policy, Governance, and Institutional Coordination: Examining mechanisms to break down silos between water and energy ministries, foster cross-sectoral dialogue, and create enabling regulatory and tariff structures.",
      "The Nexus and Climate Resilience: Building adaptive capacity in both sectors by developing diversified energy mixes that are less vulnerable to water scarcity and resilient water systems that can withstand energy disruptions.",
      "Renewable Energy for Water Security: Deploying solar, wind, and geothermal power to drive water pumping, irrigation, and treatment systems, particularly in remote and off-grid communities."
    ]
  },
  {
    title: "Ecosystems and Water Security",
    icon: Network,
    description: [
      "This sub-theme establishes the critical role of intact and healthy ecosystems as the fundamental foundation for water security.",
      "It focuses on the scientific understanding, protection, and sustainable management of the core ecological processes that generate, filter, and regulate freshwater, ensuring long-term water quantity and quality for people and economies.",
      "We seek contributions that advance the scientific understanding, protection, and sustainable management of the core ecological processes that generate and regulate freshwater."
    ],
    keyTopics: [
      "Ecosystem Services for Water Security: Quantifying the role of forests, grasslands, wetlands, and soils in regulating water cycles, including groundwater recharge, base flow maintenance, and erosion control.",
      "Biodiversity and Hydrological Function: Investigating the links between aquatic and terrestrial biodiversity and the stability, resilience, and purity of water supplies.",
      "Protecting Ecological Infrastructure: Strategies for designating and managing water towers, riparian buffers, and critical recharge zones through legal protection, community stewardship, and payment for ecosystem services (PES) schemes.",
      "Environmental Flows (E-Flows): Establishing and implementing science-based e-flow requirements to maintain river and wetland ecosystem health while balancing human water needs.",
      "Ecosystem Degradation and Water Risks: Assessing the impacts of deforestation, land degradation, and wetland loss on water availability, quality, and the frequency of hydrological extremes (floods and droughts).",
      "Policy and Economics of Ecological Infrastructure: Mainstreaming ecosystem valuation into water resources planning and developing financial instruments for conserving"

    ]
  },
];
  
    const goals = [
    'Foster dialogue among water security stakeholders across Africa',
    'Share cutting-edge research and best practices in water management',
    'Promote collaboration between academia, policy, and practice',
    'Identify priority areas for water security investment and action',
    'Strengthen capacity for water security research and implementation',
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Conference Intro */}
        <div className="max-w-4xl mx-auto text-center mb-16 ">
          <h1 className="mb-6 text-4xl md:text-5xl font-bold gradient-text">
            About AWS-2026
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The First Africa Water Security Conference (AWS-2026) is a groundbreaking initiative bringing together 
            researchers, policymakers, practitioners, and stakeholders to address the critical challenge of water 
            security across the African continent.
          </p>
        </div>

        {/* Background & Vision
        <section className="mb-16">
          <div className="grid md:grid-cols-1 gap-12 items-start">
            <div>
              <div className="flex items-center  mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Droplets className="h-6 w-6 text-[#0aa7d2]" />
                </div>
                <h2 className="text-2xl font-bold ">Conference Background</h2>
              </div>
              {aboutConference}
            </div>
            {/* <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <Target className="h-6 w-6 text-[#0aa7d2]" />
                </div>
                <h2 className="text-2xl font-bold">Vision</h2>
              </div>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                To establish AWS as the premier pan-African platform for advancing water security through science, 
                innovation, and collaborative action, contributing to the achievement of SDG 6 and Africa's Agenda 2063.
              </p>
              <div className="bg-muted/50 p-6 rounded-lg border-2 border-primary/20 hover:border-primary/40 hover:shadow-lg transition-all duration-300">
                <h4 className="mb-3 text-xl font-bold">Mission</h4>
                <p className="text-base text-muted-foreground leading-relaxed">
                  To facilitate knowledge exchange, strengthen research-policy-practice linkages, and catalyze 
                  transformative action for water security across Africa through inclusive dialogue, evidence-based 
                  solutions, and strategic partnerships.
                </p>
              </div>
            </div> */}
          {/* </div> */}
        {/* </section>  */}

          <section className="mb-16">
  <div className="max-w-4xl mx-auto">

    {/* Centered Title */}
    <div className="text-center mb-8">
      <div className="flex items-center justify-center space-x-3">
        <div className="p-3 rounded-lg bg-primary/10">
          <Droplets className="h-6 w-6 text-[#0aa7d2]" />
        </div>
        <h2 className="text-3xl font-bold">Conference Background</h2>
      </div>
    </div>

    {/* Highlight Box */}
    <div className="relative p-8 rounded-xl bg-muted/50 border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 leading-relaxed">
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary rounded-l-lg"></div>  
      
      <p className="text-base text-muted-foreground whitespace-pre-line">
        {aboutConference}
      </p>
    </div>

  </div>
</section>






     {/* Scientific Sub-Themes */}
<section className="mb-16">
  <div className="text-center mb-12">
    <h2 className="page-title">Scientific Sub-Themes</h2>
    <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
      The conference will explore multiple dimensions of water security through the following thematic areas
    </p>
  </div>

  <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
    {themes.map((theme, index) => (
      <AccordionItem key={index} value={`theme-${index}`}>
        <AccordionTrigger className="text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary">
              <theme.icon className="w-6 h-6 text-[#0aa7d2]" />
            </div>
            <span className="text-lg font-semibold">{theme.title}</span>
          </div>
        </AccordionTrigger>

        <AccordionContent className="px-2">
          {theme.description.map((para, idx) => (
            <p key={idx} className="text-muted-foreground leading-relaxed mb-3">
              {para}
            </p>
          ))}
          {theme.keyTopics && (
            <>
              <h4 className="font-semibold mt-2 mb-1">Key Topics:</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                {theme.keyTopics.map((topic, tIdx) => (
                  <li key={tIdx}>{topic}</li>
                ))}
              </ul>
            </>
          )}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
</section>


        {/* International Significance and Goals */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Globe className="h-6 w-6 text-[#0aa7d2]" />
                </div>
                <h2 className="text-2xl font-bold">International Significance</h2>
              </div>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                This conference comes at a critical juncture:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors border-l-4 border-primary">
                  <CalendarFold className="h-5 w-5 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
                  <span className="text-base text-muted-foreground leading-relaxed">
                    In 2026, countries will review progress on SDG 6 ahead of the 2030 Agenda deadline.
                  </span>
                </li>
                <li className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/5 transition-colors border-l-4 border-accent">
                  <Cloud className="h-5 w-5 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
                  <span className="text-base text-muted-foreground leading-relaxed">
                    Global climate negotiations increasingly highlight water as a key adaptation challenge.
                  </span>
                </li>
                <li className="flex items-start space-x-3 p-3 rounded-lg hover:bg-secondary/5 transition-colors border-l-4 border-secondary">
                  <Globe className="h-5 w-5 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
                  <span className="text-base text-muted-foreground leading-relaxed">
                   Africa, home to over 60% of the world’s transboundary waters, is central to debates on cooperation, peace, and sustainable development.
                  </span>
                </li>
              </ul>
                <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                AWS-2026 will place Africa at the center of international water dialogue, linking regional realities with global solutions.
              </p>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-[#0aa7d2]" />
                </div>
                <h2 className="text-2xl font-bold">Conference Goals</h2>
              </div>
              <ul className="space-y-4">
                {goals.map((goal, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-3 bg-muted/30 p-5 rounded-lg border-2 border-transparent hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                      {/* Icon for conference goals (numbered) */}
                      <span className="text-[#0aa7d2] font-bold">{index + 1}</span>
                    </div>
                    <span className="text-base text-muted-foreground leading-relaxed pt-1">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Publication Opportunities */}
        <section>
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
            <CardContent className="pt-8 pb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-4 rounded-lg bg-primary/10">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Publication Opportunities</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-4 rounded-lg hover:bg-primary/5 transition-colors border-l-4 border-primary">
                  <h4 className="mb-3 text-xl font-bold">Special Conference Issue</h4>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Selected high-quality papers presented at AWS-2026 will be invited for publication in a special 
                    issue of a leading peer-reviewed international journal focused on water resources and sustainability.
                  </p>
                </div>
                <div className="p-4 rounded-lg hover:bg-accent/5 transition-colors border-l-4 border-accent">
                  <h4 className="mb-3 text-xl font-bold">Conference Proceedings</h4>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    All accepted abstracts will be published in the official AWS-2026 conference proceedings with an 
                    ISBN, providing authors with a citable publication and wider dissemination of their work.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Details */}
        <section className="mt-16">
          <Card className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
            <CardContent className="pt-8 pb-8">
              <h2 className="mb-6 text-2xl font-bold">Conference Secretariat</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-4 rounded-lg hover:bg-primary/5 transition-colors border-l-4 border-primary">
                  <h4 className="mb-3 text-xl font-bold">Contact Information</h4>
                  <div className="space-y-3 text-base text-muted-foreground">
                    <p>
                      <strong className="text-foreground">Email:</strong> secretariat@aws-2026.org
                    </p>
                    <p>
                      <strong className="text-foreground">Phone:</strong> +254 XXX XXX XXX
                    </p>
                    <p>
                      <strong className="text-foreground">Website:</strong> www.aws-2026.org
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-lg hover:bg-accent/5 transition-colors border-l-4 border-accent">
                  <h4 className="mb-3 text-xl font-bold">Office Address</h4>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    African Centre of Excellence for Water Security
                    <br />
                    University of Nairobi
                    <br />
                    P.O. Box 30197-00100
                    <br />
                    Nairobi, Kenya
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

