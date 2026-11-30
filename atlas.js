const providers = [
  {
    "name": "AspenTech",
    "offer": "Aspen manufacturing execution solutions",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Deployment",
        "note": "Saudi Kayan batch production"
      },
      {
        "country": "QA",
        "status": "Deployment",
        "note": "ORYX GTL gas-to-liquids facility"
      }
    ],
    "industries": [
      "Chemicals & refining",
      "Oil & gas"
    ],
    "sizes": [
      "Enterprise"
    ],
    "basis": "Customer example",
    "message": "Track materials and quality through production and improve plant-wide visibility.",
    "site": "https://www.aspentech.com/",
    "content": {
      "title": "Saudi Kayan case study",
      "url": "https://www.aspentech.com/-/media/aspentech/home/resources/case-study/pdfs/fy22/q3/at-07496-saudikayancs.pdf"
    },
    "extra": [
      "https://www.aspentech.com/-/media/aspentech/home/resources/case-study/pdfs/fy22/q1/at-07218_cs_oryx-ip21_090925.pdf"
    ]
  },
  {
    "name": "Avanceon",
    "offer": "MES engineering",
    "role": "Integrator",
    "markets": [
      {
        "country": "QA",
        "status": "Offer",
        "note": "Qatar engineering site explicitly lists MES"
      },
      {
        "country": "AE",
        "status": "Office",
        "note": "Dubai operation listed"
      },
      {
        "country": "SA",
        "status": "Office",
        "note": "Saudi operation listed"
      }
    ],
    "industries": [
      "Chemicals & refining",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Deliver MES as part of plant-wide industrial engineering and automation.",
    "site": "https://avanceon.qa/",
    "content": {
      "title": "Engineering capabilities",
      "url": "https://avanceon.qa/engineering/"
    },
    "extra": [
      "https://avanceon.qa/global-locations/"
    ]
  },
  {
    "name": "AVEVA",
    "offer": "AVEVA MES",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Controware delivery and Almarai implementation services"
      },
      {
        "country": "AE",
        "status": "Offer",
        "note": "Controware names UAE implementation"
      }
    ],
    "industries": [
      "Food & beverage",
      "Consumer goods",
      "Plastics & packaging",
      "Pharma",
      "Chemicals & refining"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Standardize production workflows across sites while keeping critical execution at the plant.",
    "site": "https://www.aveva.com/en/products/manufacturing-execution-system/",
    "content": {
      "title": "Amcor case study",
      "url": "https://www.aveva.com/en/perspectives/success-stories/amcor/"
    },
    "extra": [
      "https://controware.com/solutions/aveva-mes.html"
    ]
  },
  {
    "name": "Clarien Solutions",
    "offer": "Sepasoft distribution and support",
    "role": "Distributor",
    "markets": [
      {
        "country": "SA",
        "status": "Partner",
        "note": "Authorized distributor"
      },
      {
        "country": "AE",
        "status": "Partner",
        "note": "Authorized distributor based in Abu Dhabi"
      }
    ],
    "industries": [
      "Food & beverage",
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Local tools, training and support for production automation.",
    "site": "https://www.clarien.solutions/",
    "content": {
      "title": "Vendor partner profile",
      "url": "https://www.sepasoft.com/distributor/"
    },
    "extra": []
  },
  {
    "name": "Control Shift",
    "offer": "Custom shop-floor MES",
    "role": "Custom developer",
    "markets": [
      {
        "country": "AE",
        "status": "Offer",
        "note": "Dubai team explicitly serves UAE factories"
      }
    ],
    "industries": [
      "Metal fabrication",
      "General manufacturing"
    ],
    "sizes": [
      "Small",
      "Mid-market"
    ],
    "basis": "Inferred",
    "message": "Fixed-scope custom software, machine integration and customer code ownership.",
    "site": "https://controlshift.ae/",
    "content": {
      "title": "Manufacturing service guide",
      "url": "https://controlshift.ae/manufacturing-software-development-dubai"
    },
    "extra": []
  },
  {
    "name": "Controware",
    "offer": "AVEVA MES implementation",
    "role": "Integrator",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Saudi delivery named"
      },
      {
        "country": "AE",
        "status": "Offer",
        "note": "UAE delivery named"
      }
    ],
    "industries": [
      "Food & beverage",
      "Consumer goods",
      "Pharma",
      "Chemicals & refining"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Connect work orders and plant performance to existing control and business systems.",
    "site": "https://controware.com/",
    "content": {
      "title": "Implementation guide",
      "url": "https://controware.com/solutions/aveva-mes.html"
    },
    "extra": []
  },
  {
    "name": "DAMAJ",
    "offer": "MES integration",
    "role": "Integrator",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Saudi industrial automation firm lists MES integration"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Combine plant automation and production software in one integration project.",
    "site": "https://damaj.sa/en/",
    "content": {
      "title": "Solutions and capabilities",
      "url": "https://damaj.sa/en/solutions/"
    },
    "extra": []
  },
  {
    "name": "Datacube",
    "offer": "MES implementation and support",
    "role": "Integrator",
    "markets": [
      {
        "country": "AE",
        "status": "Offer",
        "note": "Abu Dhabi headquarters and explicit MES services"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Implement and support MES alongside business system integration and plant analytics.",
    "site": "https://datacube.ae/",
    "content": {
      "title": "Plant automation service guide",
      "url": "https://datacube.ae/solution/artificial-intelligence/"
    },
    "extra": []
  },
  {
    "name": "FAST O&M",
    "offer": "Industrial automation and MES",
    "role": "Integrator",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Saudi industrial integration explicitly offered"
      }
    ],
    "industries": [
      "Chemicals & refining",
      "Oil & gas",
      "Food & beverage",
      "Plastics & packaging",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Local engineering and ongoing support across production and plant systems.",
    "site": "https://fast-arabia.com/",
    "content": {
      "title": "Service guide and FAQ",
      "url": "https://fast-arabia.com/services/industrial-automation"
    },
    "extra": []
  },
  {
    "name": "Honeywell",
    "offer": "Integrated MES for process industries",
    "role": "Platform",
    "markets": [
      {
        "country": "QA",
        "status": "Historical",
        "note": "QAFCO fertilizer installation in Mesaieed"
      }
    ],
    "industries": [
      "Chemicals & refining"
    ],
    "sizes": [
      "Enterprise"
    ],
    "basis": "Customer example",
    "message": "Unify plant production balance and operating performance in large process facilities.",
    "site": "https://www.honeywell.com/",
    "content": {
      "title": "Fertilizer industry proceedings with QAFCO case",
      "url": "https://www.arabfertilizer.org/uploads/events/3/files/120717144118_proceeding.pdf"
    },
    "extra": []
  },
  {
    "name": "IIoT Solutions",
    "offer": "ProdOptix",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Saudi-built and supported MES"
      }
    ],
    "industries": [
      "Food & beverage",
      "Automotive & aerospace",
      "Electronics",
      "General manufacturing"
    ],
    "sizes": [
      "Small",
      "Mid-market"
    ],
    "basis": "Stated",
    "message": "Saudi ownership, live production metrics and a path away from manual reporting.",
    "site": "https://www.iiotsolutions.sa/",
    "content": {
      "title": "Product and buyer FAQ",
      "url": "https://www.iiotsolutions.sa/mes.html"
    },
    "extra": []
  },
  {
    "name": "IIT Oman",
    "offer": "MES and smart manufacturing integration",
    "role": "Integrator",
    "markets": [
      {
        "country": "OM",
        "status": "Offer",
        "note": "Oman manufacturing practice explicitly lists MES"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Connect machine data, operators, quality and business systems for shop-floor visibility.",
    "site": "https://iitoman.com/",
    "content": {
      "title": "Manufacturing solutions",
      "url": "https://iitoman.com/industries/manufacturing/"
    },
    "extra": []
  },
  {
    "name": "ITGLOBAL.COM / SimpleOne",
    "offer": "SimpleMES",
    "role": "Platform",
    "markets": [
      {
        "country": "AE",
        "status": "Offer",
        "note": "UAE-specific product page"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Small",
      "Mid-market"
    ],
    "basis": "Inferred",
    "message": "Replace spreadsheet recording with configurable operator workflows and live order tracking.",
    "site": "https://ae.itglobal.com/",
    "content": {
      "title": "Product guide",
      "url": "https://ae.itglobal.com/solutions/simple-manufacturing-execution-system/"
    },
    "extra": []
  },
  {
    "name": "Proficy / Velotic",
    "offer": "Proficy Smart Factory MES",
    "role": "Platform",
    "markets": [
      {
        "country": "QA",
        "status": "Deployment",
        "note": "Qatar Steel rollout documented by GE Vernova and Velotic"
      }
    ],
    "industries": [
      "Metals",
      "General manufacturing"
    ],
    "sizes": [
      "Enterprise"
    ],
    "basis": "Customer example",
    "message": "Replace manual production and inventory tracking with live data across the steel plant.",
    "site": "https://www.velotic.com/",
    "content": {
      "title": "Qatar Steel case study",
      "url": "https://www.velotic.com/resources/case-study/qatar-steel-implements-proficy-smart-factory-mes-gain-real-time-visibility-their"
    },
    "extra": []
  },
  {
    "name": "Qais / Smart Qore",
    "offer": "Qore MES",
    "role": "Platform",
    "markets": [
      {
        "country": "QA",
        "status": "Offer",
        "note": "Doha-headquartered Qais lists Qore MES in its company profile"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Track production orders, shop-floor activity and inventory within the Qore suite.",
    "site": "https://qais.qa/",
    "content": {
      "title": "Smart Qore MES product guide",
      "url": "https://smart-qore.com/en/systems/mes/"
    },
    "extra": [
      "https://qa.linkedin.com/company/qais"
    ]
  },
  {
    "name": "Quantum International Saudi",
    "offer": "Qguar MES Pro",
    "role": "Distributor",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Saudi product listing for Qguar MES Pro"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Control and record production activity using the Qguar production management suite.",
    "site": "https://www.quantum-saudi.com/",
    "content": {
      "title": "Qguar MES product brochure",
      "url": "https://shasha.com.sa/wp-content/uploads/2023/08/QGUAR_MES_Product_Presentation_ENG.pdf"
    },
    "extra": [
      "https://www.quantum-saudi.com/our-product/qguar-mes-pro-production-management-system/"
    ]
  },
  {
    "name": "Qubris",
    "offer": "Proficy MES implementation",
    "role": "Integrator",
    "markets": [
      {
        "country": "QA",
        "status": "Deployment",
        "note": "Named implementation partner for Qatar Steel upgrade"
      }
    ],
    "industries": [
      "Metals",
      "General manufacturing"
    ],
    "sizes": [
      "Enterprise"
    ],
    "basis": "Customer example",
    "message": "Adapt MES to complex plant workflows and connect production lines to business systems.",
    "site": "https://qubris.be/",
    "content": {
      "title": "Qatar Steel case study",
      "url": "https://www.gevernova.com/software/customer-stories/qatar-steel-implements-proficy-smart-factory-mes-gain-real-time-visibility-their"
    },
    "extra": []
  },
  {
    "name": "Rockwell Automation",
    "offer": "Plex MES",
    "role": "Platform",
    "markets": [
      {
        "country": "AE",
        "status": "Office",
        "note": "Gulf sales operation and regional presence"
      },
      {
        "country": "SA",
        "status": "Office",
        "note": "Saudi operation listed in Rockwell certificate"
      }
    ],
    "industries": [
      "Automotive & aerospace",
      "Food & beverage",
      "Metal fabrication",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Cloud shop-floor control with live production, quality and traceability data.",
    "site": "https://www.rockwellautomation.com/content/plex/global/en/products/manufacturing-execution-system.html",
    "content": {
      "title": "Gulf sales announcement",
      "url": "https://www.rockwellautomation.com/en-dk/company/news/press-releases/rockwell-automation-appoints-wael-radwan.html"
    },
    "extra": [
      "https://literature.rockwellautomation.com/idc/groups/literature/documents/ct/qms-ct003_-en-e.pdf"
    ]
  },
  {
    "name": "SAP",
    "offer": "SAP Digital Manufacturing",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Office",
        "note": "Saudi office coverage"
      },
      {
        "country": "AE",
        "status": "Office",
        "note": "UAE office coverage"
      },
      {
        "country": "OM",
        "status": "Office",
        "note": "Oman office coverage"
      },
      {
        "country": "QA",
        "status": "Office",
        "note": "Qatar office coverage"
      }
    ],
    "industries": [
      "Automotive & aerospace",
      "Consumer goods",
      "Electronics",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Connect business planning with cloud-based production execution and plant-level visibility.",
    "site": "https://www.sap.com/products/scm/digital-manufacturing.html",
    "content": {
      "title": "SAP Community FAQ",
      "url": "https://pages.community.sap.com/topics/digital-manufacturing/faq"
    },
    "extra": [
      "https://www.sap.com/about/company/office-locations.html"
    ]
  },
  {
    "name": "Sepasoft",
    "offer": "Sepasoft MES for Ignition",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Partner",
        "note": "Authorized Clarien territory"
      },
      {
        "country": "AE",
        "status": "Partner",
        "note": "Authorized Clarien territory"
      }
    ],
    "industries": [
      "Food & beverage",
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Extend Ignition with manufacturing execution modules through an authorized regional channel.",
    "site": "https://www.sepasoft.com/",
    "content": {
      "title": "Distributor directory",
      "url": "https://www.sepasoft.com/distributor/"
    },
    "extra": []
  },
  {
    "name": "Siemens Digital Industries Software",
    "offer": "Opcenter Execution",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Office",
        "note": "Riyadh software office with manufacturing operations remit"
      },
      {
        "country": "AE",
        "status": "Office",
        "note": "UAE software office listed"
      }
    ],
    "industries": [
      "Automotive & aerospace",
      "Electronics",
      "Food & beverage",
      "Pharma",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Digitize production and quality workflows for highly varied or complex manufacturing.",
    "site": "https://www.siemens.com/en-us/products/opcenter/execution/",
    "content": {
      "title": "Opcenter blog",
      "url": "https://blogs.sw.siemens.com/opcenter/the-future-of-manufacturing-why-innovation-in-mes-is-no-longer-optional/"
    },
    "extra": [
      "https://www.siemens.com/en-us/company/software-office-locations/",
      "https://press.siemens.com/middleeast/en/pressrelease/siemens-opens-new-office-saudi-arabia-accelerating-digital-transformation-kingdom-1"
    ]
  },
  {
    "name": "Softwiro",
    "offer": "MESwiro",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Offer",
        "note": "Saudi availability and named cities"
      }
    ],
    "industries": [
      "Metal fabrication",
      "Wood & furniture",
      "Plastics & packaging",
      "General manufacturing"
    ],
    "sizes": [
      "Small",
      "Mid-market"
    ],
    "basis": "Stated",
    "message": "Arabic-first shop-floor workflows and self-hosting on existing hardware.",
    "site": "https://softwiro.com/",
    "content": {
      "title": "Product guide and FAQ",
      "url": "https://softwiro.com/systems/meswiro.html"
    },
    "extra": []
  },
  {
    "name": "SSM Infotech",
    "offer": "Custom steel MES",
    "role": "Integrator",
    "markets": [
      {
        "country": "OM",
        "status": "Deployment",
        "note": "Sohar Steel implementation across melt shop and rolling mill"
      }
    ],
    "industries": [
      "Metals"
    ],
    "sizes": [
      "Enterprise"
    ],
    "basis": "Customer example",
    "message": "Track production across linked steelmaking stages and replace manual reporting.",
    "site": "https://www.ssminfotech.biz/",
    "content": {
      "title": "Sohar Steel case study",
      "url": "https://www.ssminfotech.biz/post/mes-implementation-for-steel-manufacturing-plant-sohar-steel-oman"
    },
    "extra": []
  },
  {
    "name": "Techanic Infotech",
    "offer": "Custom MES software development",
    "role": "Custom developer",
    "markets": [
      {
        "country": "AE",
        "status": "Offer",
        "note": "UAE-specific MES development guide"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Unclear"
    ],
    "basis": "Unclear",
    "message": "Build MES workflows around existing factory software and operating needs.",
    "site": "https://www.techanicinfotech.ae/",
    "content": {
      "title": "UAE MES development blog",
      "url": "https://www.techanicinfotech.ae/blog/custom-manufacturing-execution-system-software-development-in-uae"
    },
    "extra": []
  },
  {
    "name": "Trutech",
    "offer": "MES engineering and commissioning",
    "role": "Integrator",
    "markets": [
      {
        "country": "AE",
        "status": "Offer",
        "note": "UAE engineering team lists MES design through commissioning"
      }
    ],
    "industries": [
      "Chemicals & refining",
      "Oil & gas",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "A single engineering team for design, integration, testing and commissioning.",
    "site": "https://www.trutech.ae/",
    "content": {
      "title": "Engineering services",
      "url": "https://www.trutech.ae/products_services/services/engineeringServices/advanced-automation-services"
    },
    "extra": []
  },
  {
    "name": "Tulip Interfaces",
    "offer": "Composable MES",
    "role": "Platform",
    "markets": [
      {
        "country": "QA",
        "status": "Partner",
        "note": "Qatar Development Bank Factory One partnership"
      }
    ],
    "industries": [
      "General manufacturing"
    ],
    "sizes": [
      "Small",
      "Mid-market"
    ],
    "basis": "Stated",
    "message": "Configurable production apps and hands-on adoption for smaller manufacturers.",
    "site": "https://tulip.co/",
    "content": {
      "title": "Factory One partnership announcement",
      "url": "https://tulip.co/press/tulip-interfaces-and-qatar-development-bank-partner-to-advance-digital-transformation-in-manufacturing/"
    },
    "extra": [
      "https://www.factoryone.qa/en/about/what-is-factory-one"
    ]
  },
  {
    "name": "XSAT FZE",
    "offer": "Custom MES integration",
    "role": "Integrator",
    "markets": [
      {
        "country": "AE",
        "status": "Offer",
        "note": "Dubai MES capabilities brochure"
      }
    ],
    "industries": [
      "Oil & gas",
      "Chemicals & refining",
      "General manufacturing"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Custom production systems for industrial plants and field operations.",
    "site": "https://xsat.global/",
    "content": {
      "title": "MES capabilities brochure",
      "url": "https://xsat.global/wp-content/uploads/2021/09/XSAT_Brochure-of-capabilities-MES_00.pdf"
    },
    "extra": []
  },
  {
    "name": "Yokogawa",
    "offer": "OpreX Batch MES and production management",
    "role": "Platform",
    "markets": [
      {
        "country": "SA",
        "status": "Office",
        "note": "Saudi operation listed"
      },
      {
        "country": "AE",
        "status": "Office",
        "note": "UAE operation listed"
      },
      {
        "country": "OM",
        "status": "Office",
        "note": "Oman operation listed"
      },
      {
        "country": "QA",
        "status": "Office",
        "note": "Qatar operation listed"
      }
    ],
    "industries": [
      "Chemicals & refining",
      "Oil & gas"
    ],
    "sizes": [
      "Mid-market",
      "Enterprise"
    ],
    "basis": "Inferred",
    "message": "Guide batch operators, monitor production status and connect control and business software.",
    "site": "https://www.yokogawa.com/mea/",
    "content": {
      "title": "Batch MES launch",
      "url": "https://www.yokogawa.com/ph/news/press-releases/2024/2024-10-28-01/"
    },
    "extra": [
      "https://www.yokogawa.com/mea/offices/"
    ]
  }
];
(function(){
const countries = {SA:"Saudi Arabia", AE:"United Arab Emirates", OM:"Oman", QA:"Qatar"};
const sizes = ["Small", "Mid-market", "Enterprise", "Unclear"];
const industries = [...new Set(providers.flatMap(provider => provider.industries))].sort();
const byId = id => document.getElementById(id);
const controls = ["query","country","industry","size","group"].map(byId);
const [query,country,industry,size,group] = controls;
const grid = byId("grid");
const dialog = byId("detail");
function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function link(title, url) {
  const node = element("a", title);
  node.href = url;
  node.target = "_blank";
  node.rel = "noopener";
  return node;
}
function options(select, all, choices) {
  select.add(new Option(all, ""));
  choices.forEach(([key, label]) => select.add(new Option(label, key)));
}
function show(provider) {
  const body = byId("detail-body");
  const heading = element("h2", provider.name);
  heading.id = "detail-title";
  const terms = element("dl");
  const facts = [
    ["Industry", provider.industries.join(" · ")],
    ["Business size", provider.sizes.join(" · ") + " (" + provider.basis.toLowerCase() + ")"],
    ["Sales messaging", provider.message]
  ];
  facts.forEach(([label, value]) => terms.append(element("dt", label), element("dd", value)));
  const markets = element("ul");
  provider.markets.forEach(({country,status,note}) => markets.append(element("li", countries[country] + " · " + status + " — " + note)));
  const extra = element("ul");
  provider.extra.forEach(url => {
    const item = element("li");
    item.append(link(new URL(url).hostname.replace(/^www\./, ""), url));
    extra.append(item);
  });
  body.replaceChildren(element("p",provider.role,"kicker"), heading, element("p",provider.offer), link("Provider website",provider.site), terms, element("h3","Country evidence"), markets, element("h3","Content and sources"), link(provider.content.title,provider.content.url), extra);
  dialog.showModal();
}
function render() {
  const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = providers.filter(provider => {
    const searchable = [provider.name,provider.offer,provider.message,provider.role,provider.content.title, ...provider.industries,...provider.sizes,...provider.markets.map(market=>countries[market.country]+" "+market.note)].join(" ").toLowerCase();
    return words.every(word=>searchable.includes(word))
      && (!country.value || provider.markets.some(market=>market.country===country.value))
      && (!industry.value || provider.industries.includes(industry.value))
      && (!size.value || provider.sizes.includes(size.value));
  });
  const dimensions = {
    industry: {keys:industries, labels:{}, matches:(provider,key)=>provider.industries.includes(key), filter:industry.value},
    country: {keys:Object.keys(countries), labels:countries, matches:(provider,key)=>provider.markets.some(market=>market.country===key), filter:country.value},
    size: {keys:sizes, labels:{}, matches:(provider,key)=>provider.sizes.includes(key), filter:size.value}
  };
  const dimension = dimensions[group.value];
  grid.replaceChildren();
  byId("count").textContent = matches.length + " / " + providers.length + " providers";
  for (const key of dimension.filter ? [dimension.filter] : dimension.keys) {
    const members = matches.filter(provider=>dimension.matches(provider,key));
    if (!members.length) continue;
    const card = element("section", "", "card");
    card.append(element("h2", (dimension.labels[key] || key) + " · " + members.length));
    members.forEach(provider=>{
      const button = element("button", "", "provider");
      button.type = "button";
      const badges = element("span",provider.markets.map(market=>market.country).join(" · "));
      badges.setAttribute("aria-hidden","true");
      button.append(badges,element("strong",provider.name),element("small",provider.offer+" · "+provider.role));
      button.addEventListener("click",()=>show(provider));
      card.append(button);
    });
    grid.append(card);
  }
  if (!matches.length) grid.append(element("p","No providers match. Try changing the search or filters."));
}
options(country,"All countries",Object.entries(countries));
options(industry,"All industries",industries.map(value=>[value,value]));
options(size,"All sizes",sizes.map(value=>[value,value]));
controls.forEach(control=>control.addEventListener("input",render));
document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll("[data-view]").forEach(tab=>tab.setAttribute("aria-pressed",String(tab===button)));
  byId("map").hidden = button.dataset.view !== "map";
  byId("method").hidden = button.dataset.view !== "method";
}));
byId("total").textContent = providers.length + " providers";
render();
})();
