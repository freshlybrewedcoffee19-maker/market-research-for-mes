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
    ],
    "revenueEntity": "AspenTech / Emerson group",
    "revenueDisclosure": "Separate post-acquisition revenue basis not comparable; AspenTech is within Emerson",
    "revenueEvidence": "Group-level context only",
    "revenueSource": "https://ir.emerson.com/news-events/press-releases/detail/617/emerson-reports-fourth-quarter-and-full-year-2025-results-provides-initial-2026-outlook",
    "revenueBand": "Large parent group"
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
    ],
    "revenueEntity": "Avanceon Limited group",
    "revenueDisclosure": "PKR 15.9bn FY2025 consolidated revenue",
    "revenueEvidence": "Group revenue disclosed",
    "revenueSource": "https://dps.psx.com.pk/download/document/277710.pdf#page=34",
    "revenueBand": "Large parent group"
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
    ],
    "revenueEntity": "Schneider Electric group",
    "revenueDisclosure": "USD 40.3bn FY2025 group revenue; AVEVA standalone revenue not separately disclosed",
    "revenueEvidence": "Parent group disclosed",
    "revenueSource": "https://www.se.com/ww/en/assets/564/document/528237/release-fy-results-2025.pdf#page=1",
    "revenueBand": "Large parent group"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Honeywell International group",
    "revenueDisclosure": "USD 37.4bn FY2025 group revenue; MES product revenue not separately disclosed",
    "revenueEvidence": "Parent group disclosed",
    "revenueSource": "https://www.sec.gov/Archives/edgar/data/773840/000077384026000013/hon-20251231.htm",
    "revenueBand": "Large parent group"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "GE Vernova software business",
    "revenueDisclosure": "USD 36.4bn FY2025 GE Vernova group revenue; software unit revenue not disclosed",
    "revenueEvidence": "Parent group disclosed",
    "revenueSource": "https://www.gevernova.com/investors",
    "revenueBand": "Large parent group"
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
    ],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    ],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    ],
    "revenueEntity": "Rockwell Automation group",
    "revenueDisclosure": "USD 8.3bn FY2025 group revenue; Plex product revenue not separately disclosed",
    "revenueEvidence": "Parent group disclosed",
    "revenueSource": "https://www.rockwellautomation.com/content/dam/rockwell-automation/documents/pdf/company/about-us/ir/2025/ROK-AR-2025-Final.pdf#page=30",
    "revenueBand": "Large parent group"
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
    ],
    "revenueEntity": "SAP SE group",
    "revenueDisclosure": "EUR 36.8bn FY2025 group revenue; MES product revenue not separately disclosed",
    "revenueEvidence": "Parent group disclosed",
    "revenueSource": "https://www.sap.com/integrated-reports/2025/en/datahub/financial-data.html",
    "revenueBand": "Large parent group"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    ],
    "revenueEntity": "Siemens AG group",
    "revenueDisclosure": "EUR 78.9bn FY2025 group revenue; software unit revenue not separately disclosed",
    "revenueEvidence": "Parent group disclosed",
    "revenueSource": "https://assets.ctfassets.net/17si5cpawjzf/3XulIKlbpUZ6RplTRZbdKQ/2228242f3c9337073601ddd9e860d36a/Siemens_Report_FY2025__1_.pdf#page=43",
    "revenueBand": "Large parent group"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    ],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    "extra": [],
    "revenueEntity": "Provider company or local entity",
    "revenueDisclosure": "No reliable public annual revenue found in this scan",
    "revenueEvidence": "Unknown",
    "revenueSource": "",
    "revenueBand": "Revenue undisclosed"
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
    ],
    "revenueEntity": "Yokogawa Electric group",
    "revenueDisclosure": "JPY 604.8bn FY2025 revenue",
    "revenueEvidence": "Group revenue disclosed",
    "revenueSource": "https://cdn-nc.yokogawa.com/19/20727/tabs/ir_2026yreports-06.pdf#page=6",
    "revenueBand": "Large parent group"
  }
];
(() => {
const countries = {SA:"Saudi Arabia", AE:"UAE", OM:"Oman", QA:"Qatar"};
const keys = Object.keys(countries);
const byId = id => document.getElementById(id);
const listRows = [...document.querySelectorAll(".provider-list .provider")];
const marketKey = provider => keys.filter(key => provider.markets.some(market => market.country === key)).join("+");
const combinations = [...new Set(providers.map(marketKey))].sort((a,b) => a.split("+").length-b.split("+").length || a.localeCompare(b));
const sections = {map:byId("map"),countries:byId("countries"),messaging:byId("messaging")};

function button(label, action){
  const control = document.createElement("button");
  control.type = "button";
  control.textContent = label;
  control.setAttribute("aria-pressed","false");
  control.addEventListener("click",action);
  return control;
}
function choose(container,selected){
  container.querySelectorAll("button").forEach(control=>control.setAttribute("aria-pressed",String(control===selected)));
}
function providerList(members){
  const list = document.createElement("ul");
  list.className = "provider-list";
  members.forEach(provider => {
    const item = document.createElement("li");
    const control = listRows[providers.indexOf(provider)].cloneNode(true);
    control.addEventListener("click",()=> {
      listRows[providers.indexOf(provider)].click();
      document.getElementById("detail").addEventListener("close",()=>control.focus(),{once:true});
    });
    item.append(control);
    list.append(item);
  });
  return list;
}
function showCountry(control,title,members){
  choose(document.querySelector(".country-layout"),control);
  byId("country-results-title").textContent=title+" · "+members.length;
  byId("country-results").replaceChildren(providerList(members));
}
document.querySelectorAll("[data-country]").forEach(control=>{
  const key=control.dataset.country;
  const members=providers.filter(provider=>provider.markets.some(market=>market.country===key));
  const label=document.createElement("span");
  label.textContent=countries[key]+" · "+members.length;
  control.append(label);
  control.addEventListener("click",()=>showCountry(control,countries[key],members));
});
const exact=byId("combinations");
exact.className="choices";
combinations.forEach(key=>{
  const members=providers.filter(provider=>marketKey(provider)===key);
  const title=key.split("+").map(country=>countries[country]).join(" + ");
  const control=button(title+" · "+members.length,()=>showCountry(control,title+" only",members));
  exact.append(control);
});
const junction = document.querySelector(".venn");
for (const [key,title,position] of [
  ["SA+AE","Saudi Arabia + UAE","top-overlap"],
  ["SA+AE+OM+QA","All four countries","center-overlap"]
]){
  const members=providers.filter(provider=>marketKey(provider)===key);
  const control=button(String(members.length),()=>showCountry(control,title+" only",members));
  control.className="overlap "+position;
  control.setAttribute("aria-label",title+" only, "+members.length+" providers");
  junction.append(control);
}
document.querySelector("[data-country=SA]").click();

const themes = {
  "Live production visibility":["IIoT Solutions","ITGLOBAL.COM / SimpleOne","Qais / Smart Qore","Proficy / Velotic","Quantum International Saudi","SSM Infotech"],
  "Quality, traceability and control":["Yokogawa","AspenTech","Honeywell","Rockwell Automation","Softwiro"],
  "Multi-site standards and flexible software":["AVEVA","Siemens Digital Industries Software","Tulip Interfaces","Sepasoft","SAP"],
  "Integration and local support":["Avanceon","Clarien Solutions","Control Shift","Controware","DAMAJ","Datacube","FAST O&M","IIT Oman","Qubris","Techanic Infotech","Trutech","XSAT FZE"]
};
const editorial = {
  "AVEVA":["Blog","Standardizing manufacturing across sites","https://www.aveva.com/en/perspectives/blog/aveva-manufacturing-execution-system-2023-introduces-an-enterprise-mes-architecture-that-helps-standardize-multi-site-operations/","Use a shared MES setup to standardize and roll out production processes across plants."],
  "Siemens Digital Industries Software":["Blog","Why innovation in MES is no longer optional","https://blogs.sw.siemens.com/opcenter/the-future-of-manufacturing-why-innovation-in-mes-is-no-longer-optional/","Modernize MES as manufacturing needs change, with greater flexibility and better use of production data."],
  "Tulip Interfaces":["Press release","Qatar Development Bank and Tulip partnership","https://tulip.co/press/tulip-interfaces-and-qatar-development-bank-partner-to-advance-digital-transformation-in-manufacturing/","Help smaller manufacturers experiment with adaptable digital production tools through Factory One."],
  "Yokogawa":["Press release","OpreX Batch MES launch","https://www.yokogawa.com/news/press-releases/2024/2024-10-28-01/","Guide operators through batch production and monitor process status in specialty and fine chemicals."],
  "Sepasoft":["Product announcement","MES Platform 4.0 updates","https://www.sepasoft.com/sepasoft-news/mes-4-0/","Modernize Ignition-based production tracking and execution with the next version of Sepasoft’s MES platform."],
  "Techanic Infotech":["Blog","UAE custom MES development guide","https://www.techanicinfotech.ae/blog/custom-manufacturing-execution-system-software-development-in-uae","Build execution workflows around the factory’s existing systems and operating needs."]
};
function showTheme(name, selected){
  choose(byId("themes"),selected);
  const output=byId("message-results");
  const heading=document.createElement("h3");
  heading.textContent=name;
  const list=document.createElement("ul");
  list.className="message-list";
  const members=themes[name].map(name=>providers.find(provider=>provider.name===name));
  for (const provider of [...members.filter(p=>editorial[p.name]),...members.filter(p=>!editorial[p.name])]){
    const article=document.createElement("li");
    const source=editorial[provider.name]||["Other public source",provider.content.title,provider.content.url,provider.message];
    const label=document.createElement("strong");
    label.textContent=provider.name;
    const summary=document.createElement("p");
    summary.textContent=source[3];
    const link=document.createElement("a");
    link.textContent=source[0]+" · "+source[1];
    link.href=source[2];
    link.target="_blank";
    link.rel="noopener";
    article.append(label,summary,link);
    list.append(article);
  }
  output.replaceChildren(heading,list);
}
const themeControls=byId("themes");
themeControls.className="choices";
Object.entries(themes).forEach(([name,members])=>{
  const control=button(name+" · "+members.length,()=>showTheme(name,control));
  themeControls.append(control);
});
themeControls.querySelector("button").click();

const revenue = byId("revenue");
sections.revenue = revenue;
const bandBox = byId("revenue-bands");
const revenueResults = byId("revenue-results");
const bands = ["Large parent group", "Revenue undisclosed"];
function showRevenue(band, control) {
  choose(bandBox, control);
  const members = providers.filter(provider => provider.revenueBand === band);
  const list = document.createElement("ul");
  list.className = "message-list";
  members.forEach(provider => {
    const item = document.createElement("li");
    const heading = document.createElement("strong");
    heading.textContent = provider.name;
    const entity = document.createElement("p");
    entity.textContent = provider.revenueEntity + " · " + provider.revenueDisclosure;
    const basis = document.createElement("small");
    basis.textContent = provider.revenueEvidence + " · " + provider.role;
    item.append(heading, entity, basis);
    if (provider.revenueSource) {
      const source = document.createElement("a");
      source.href = provider.revenueSource;
      source.target = "_blank";
      source.rel = "noopener";
      source.textContent = "Annual report or company source";
      item.append(source);
    }
    list.append(item);
  });
  const title = document.createElement("h3");
  title.textContent = band + " · " + members.length;
  revenueResults.replaceChildren(title, list);
}
bands.forEach(band => {
  const control = button(band, () => showRevenue(band, control));
  bandBox.append(control);
});
showRevenue("Large parent group", bandBox.querySelector("button"));
sections.method=byId("method");
const views=[...document.querySelectorAll("[data-view]")];
views.forEach(control=>control.addEventListener("click",()=>{
  choose(control.parentElement,control);
  for (const [name,section] of Object.entries(sections)) section.hidden=name!==control.dataset.view;
}));
})();

