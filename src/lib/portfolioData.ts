export const AUTHORITATIVE_PROFILE = {
  experience: {
    dates: "May–September 2026"
  },
  education: {
    institution: "Institute of Innovation in Technology and Management",
    degree: "Bachelor of Computer Applications (BCA)",
    batch: "2023–2026"
  },
  contact: {
    email: "ksr2004it@gmail.com",
    linkedin: "https://www.linkedin.com/in/kashish-rajawat-48a344294",
    location: "New Delhi, India"
  }
};

interface CaseStudyAssets {
  brand: string;
  heroImage: { webp: string; alt: string };
  supportingImages: { webp: string; alt: string; title: string; format: string; authorship?: string }[];
}

export const CASE_STUDIES: Record<string, CaseStudyAssets> = {
  kreeva: {
    brand: "Kreeva",
    heroImage: {
      webp: "/work/kreeva/kreeva_hero_01.webp",
      alt: "Kreeva Luxury Narrative Cover with Crimson and Gold Editorial Framing"
    },
    supportingImages: [
      {
        webp: "/work/kreeva/kreeva_swaranaya_01.webp",
        alt: "Kreeva Swaranaya Static EDM designed by Kashish",
        title: "Swaranaya Static EDM Suite",
        format: "EDM / Direct Response",
        authorship: "Designed by Kashish"
      },
      {
        webp: "/work/kreeva/kreeva_envelope_01.webp",
        alt: "Kreeva Corporate Stationery Envelope with Gold Foil Emboss",
        title: "Corporate Stationery Envelope Mockup",
        format: "Print & Stationery",
        authorship: "Designed by Kashish"
      },
      {
        webp: "/work/kreeva/kreeva_card_01.webp",
        alt: "Congratulations message with a gold ornament on black",
        title: "Homeowner congratulations card · Interior",
        format: "Print & Stationery"
      },
      {
        webp: "/work/kreeva/kreeva_card_02.webp",
        alt: "Gold Kreeva wordmark centered on black stationery",
        title: "Homeowner congratulations card · Exterior",
        format: "Print & Stationery"
      },
      {
        webp: "/work/kreeva/kreeva_support_01.webp",
        alt: "Kreeva Friendship Day Editorial Social Story",
        title: "Friendship Day Narrative",
        format: "Editorial Social Story"
      },
      {
        webp: "/work/kreeva/kreeva_support_02.webp",
        alt: "Kreeva Friendship Day Story Finale Layout",
        title: "Friendship Day Narrative — Finale",
        format: "Editorial Social Story"
      }
    ]
  },
  trevoc: {
    brand: "Trevoc",
    heroImage: {
      webp: "/work/trevoc/trevoc_hero_01.webp",
      alt: "Trevoc Sector 56 Gurugram Art of Stillness Panoramic Luxury Grid"
    },
    supportingImages: [
      {
        webp: "/work/trevoc/trevoc_support_01.webp",
        alt: "Trevoc Sound of Tranquility twilight terrace overlooking Gurugram skyline",
        title: "The Sound of Tranquility",
        format: "Panoramic social grid"
      },
      {
        webp: "/work/trevoc/trevoc_support_02.webp",
        alt: "Trevoc Art of Arrival sovereign portico and chauffeur vehicle staging",
        title: "The Feel of Arrival",
        format: "Panoramic social grid"
      },
      {
        webp: "/work/trevoc/trevoc_support_03.webp",
        alt: "Trevoc Taste of Celebration sunset rooftop dining experience",
        title: "The Taste of Celebration",
        format: "Panoramic social grid"
      },
      {
        webp: "/work/trevoc/trevoc_support_04.webp",
        alt: "Trevoc OTT Teaser Brochures Are Retiring in Dark Architectural Framing",
        title: "OTT Teaser: 'Brochures Are Retiring'",
        format: "Campaign Teaser (2.4:1)"
      },
      {
        webp: "/work/trevoc/trevoc_support_05.webp",
        alt: "Trevoc OTT Teaser Walkthroughs Are Retiring Widescreen Layout",
        title: "OTT Teaser: 'Walkthroughs Are Retiring'",
        format: "Campaign Teaser (2.4:1)"
      },
      {
        webp: "/work/trevoc/trevoc_support_07.webp",
        alt: "Trevoc SVS reel cover Art of Stillness pool scene",
        title: "The Art of Stillness · Reel cover",
        format: "Static keyframe"
      }
    ]
  },
  "indus-valley": {
    brand: "Indus Valley",
    heroImage: {
      webp: "/work/indus-valley/indus-valley_hero_01.webp",
      alt: "Indus Valley Himalayan Hill Cottages Panoramic Grid"
    },
    supportingImages: [
      {
        webp: "/work/indus-valley/indus-valley_support_01.webp",
        alt: "Indus Valley Dholera SIR Investment EDM with Economic Charts",
        title: "Dholera SIR Infrastructure Intelligence EDM",
        format: "EDM / Direct Response"
      },
      {
        webp: "/work/indus-valley/indus-valley_support_02.webp",
        alt: "World map pointing to Dholera with company logos across regions",
        title: "Global Technology · Dholera map",
        format: "Infographic / Market News"
      },
      {
        webp: "/work/indus-valley/indus-valley_support_03.webp",
        alt: "Indus Valley infrastructure graphic with a circular city model and gears",
        title: "Where Industries Create Cities",
        format: "Infrastructure campaign graphic"
      }
    ]
  },
  "elevate-vanya": {
    brand: "Elevate Vanya",
    heroImage: {
      webp: "/work/elevate-vanya/elevate-vanya_hero_01.webp",
      alt: "Three-part Elevate Vanya campaign featuring a warm Himalayan interior at sunset"
    },
    supportingImages: [
      {
        webp: "/work/elevate-vanya/elevate-vanya_standee_02.webp",
        alt: "Elevate Vanya 2:1 Ratio Exhibition Standee",
        title: "2:1 Exhibition Roll-up Standee S-2",
        format: "Print / Exhibition Collateral",
        authorship: "Designed by Kashish"
      },
      {
        webp: "/work/elevate-vanya/elevate-vanya_support_02.webp",
        alt: "Dark timber and warm lighting in an Elevate Vanya interior",
        title: "Long Shadow · Social tile",
        format: "Multi-Tile Social Grid"
      },
      {
        webp: "/work/elevate-vanya/elevate-vanya_blog_01.webp",
        alt: "Elevate Vanya Editorial Blog Banner",
        title: "Editorial Blog & Thought Leadership Banner",
        format: "Digital Editorial"
      }
    ]
  },
  soul: {
    brand: "Soul / Vankriti",
    heroImage: {
      webp: "/work/soul/soul_hero_01.webp",
      alt: "Soul / Vankriti 12K Panoramic Eco-Luxury Forest Living Grid"
    },
    supportingImages: [
      {
        webp: "/work/soul/soul_edm_01.webp",
        alt: "Soul Vankriti August Client Nurture EDM 01",
        title: "August Nurture EDM 01 — Forest Escape",
        format: "EDM / Direct Response"
      },
      {
        webp: "/work/soul/soul_cp_01.webp",
        alt: "Soul Channel Partner B2B Network Growth Creative",
        title: "Channel Partner B2B Acquisition Creative",
        format: "B2B Marketing Collateral"
      },
      {
        webp: "/work/soul/soul_festive_01.webp",
        alt: "Soul Vankriti Cultural Celebration Graphic",
        title: "Guru Purnima greeting",
        format: "Festive Social Post"
      },
      {
        webp: "/work/soul/soul_grid_02.webp",
        alt: "Soul Canopy Architectural Grid Detail",
        title: "From Earth to Heart · Forest view",
        format: "Multi-Tile Social Grid"
      }
    ]
  }
};
