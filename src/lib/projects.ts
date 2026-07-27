export type ProjectSlide = {
  src: string;
  /** Optional MP4 for motion slides; `src` is used as the poster frame */
  videoSrc?: string;
  /** Loop playback (e.g. event background loops) */
  loop?: boolean;
  /** Optional detail crop shown in the circular hover zoom lens */
  detailSrc?: string;
  /** Bold caption lead-in, e.g. "2020 Championship" */
  title?: string;
  /** Secondary line naming what is on screen, e.g. "Smooth Gradients Fading to Black" */
  subtitle?: string;
  caption?: string;
  /** Extra classes on the slide image (e.g. to shrink wide banners) */
  imageClassName?: string;
  /** Inline styles on the slide image (reliable for one-off sizing) */
  imageStyle?: Record<string, string | number>;
};

export type Project = {
  slug: string;
  title: string;
  /** Uppercase tagline — title box line 2 */
  subtitle: string;
  /** e.g. 02.2016 —— Pres. — optional; not shown in UI */
  dateRange?: string;
  /** Overlay credit line, e.g. "Senior Graphic Designer" */
  role?: string;
  shortDescription: string;
  /** Long-form paragraph shown in the detail overlay header */
  description?: string;
  href: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  gallery?: string[];
  /** Captioned slides for the detail overlay; takes precedence over image+gallery */
  slides?: ProjectSlide[];
};

const enc = (path: string) =>
  path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

export const PROJECTS: Project[] = [
  {
    slug: "hall-of-fame-induction-ads",
    title: "Hall of Fame Induction Ads",
    subtitle: "Commemorative Print Advertising",
    role: "Senior Graphic Designer",
    shortDescription:
      "Commemorative ads celebrating 2024 Hall of Fame inductions for Kanaan, Montoya, and Dixon.",
    description:
      "Created to celebrate the 2024 Indianapolis Motor Speedway Hall of Fame induction of Tony Kanaan and Juan Pablo Montoya, along with Scott Dixon's Motorsports Hall of Fame of America induction, this commemorative advertising campaign honors three legendary careers through bold editorial design, premium typography, and impactful visual storytelling. The series balances historic achievement with contemporary branding, resulting in a cohesive collection of print advertisements that celebrate each driver's lasting contribution to motorsports.",
    href: "#projects",
    image: enc(
      "/images/projects/FEATURED/MHD_FEATURED_HALL of FAME ADS_HERO CARD.jpg"
    ),
    imageAlt:
      "2024 Indianapolis Motor Speedway Hall of Fame Inductees commemorative ad hero",
    featured: true,
    slides: [
      {
        src: enc(
          "/images/projects/FEATURED/CGR.DIXON.MHFA.INDUCTION.AD.jpg"
        ),
        title: "Scott Dixon Induction",
        caption:
          "Commemorating Scott Dixon's 2024 Motorsports Hall of Fame of America induction with bold editorial typography and career milestone storytelling.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/CGR.KANAAN.MONTOYA.IMSHA.INDUCTION.AD.FULL PAGE 1.jpg"
        ),
        title: "Kanaan & Montoya Full Page",
        caption:
          "A full-page print advertisement celebrating Tony Kanaan and Juan Pablo Montoya as 2024 Indianapolis Motor Speedway Hall of Fame inductees.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/CGR.KANAAN.MONTOYA.IMSHA.INDUCTION.AD.jpg"
        ),
        title: "Kanaan & Montoya Spread",
        caption:
          "A dual-portrait commemorative ad unit honoring Chip Ganassi Racing's 2024 IMS Hall of Fame inductees.",
      },
    ],
  },
  {
    slug: "cadillac-brand-pattern-system",
    title: "Cadillac Brand Pattern System",
    subtitle: "Custom Print Transition System",
    role: "Senior Graphic Designer",
    shortDescription:
      "A custom crest-based transition system that preserves Cadillac Racing's brand colors in large-format print.",
    description:
      "When reproducing large-format graphics, smooth color fades into black often lose vibrancy and become muddy during print production. To preserve Cadillac Racing's premium brand colors, I developed a custom transition system that replaces traditional halftone dots with a repeating Cadillac Crest motif. The result maintained color integrity, reinforced the brand at a microscopic level, and transformed a common production technique into a distinctive design element. The solution was adopted for Cadillac Racing applications and recognized by General Motors leadership for its innovation and attention to detail.",
    href: "#projects",
    image: enc(
      "/images/projects/FEATURED/MHD_FEATURED_CADILLAC BRAND PATTERN SYSTEM_HERO CARD.jpg"
    ),
    imageAlt:
      "Cadillac Brand Pattern System crest-based print transition hero",
    featured: true,
    slides: [
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CADILLAC BRAND PATTERN SYSTEM_SMOOTH GRADIENT.svg"
        ),
        title: "The Challenge",
        subtitle: "Traditional Smooth Gradients",
        caption:
          "Smooth color fades into black routinely lose vibrancy and turn muddy in large-format print production, threatening Cadillac Racing's premium brand colors.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CADILLAC BRAND PATTERN SYSTEM_PATTERN GRADIENT.svg"
        ),
        title: "The System",
        subtitle: "Crest Motif Transition Pattern",
        caption:
          "A custom transition system replaces traditional halftone dots with a repeating Cadillac Crest motif, preserving color integrity across the fade.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CADILLAC BRAND PATTERN SYSTEM_PATTERN CLOSEUP.svg"
        ),
        title: "The Detail",
        subtitle: "Microscopic Crest Close-Up",
        caption:
          "At a microscopic level, the crest pattern reinforces the brand — turning a common production technique into a distinctive, ownable design element.",
      },
    ],
  },
  {
    slug: "cgr-canepa-exhibition",
    title: "CGR | Canepa Exhibition",
    subtitle: "35th Anniversary Poster Series",
    role: "Senior Graphic Designer",
    shortDescription:
      "Exhibition poster series for Canepa Motorsports celebrating Chip Ganassi Racing's 35th anniversary.",
    description:
      "Created for an exclusive Canepa Motorsports exhibition celebrating Chip Ganassi Racing's 35th anniversary, this poster series highlights four championship-winning drivers through bold typography, custom 3D vehicle visualization, and modern editorial design. While each poster establishes its own visual identity, the collection functions as a unified campaign through consistent layouts, typography, and color systems—creating a premium exhibition experience that celebrates the team's legacy while showcasing each driver's unique accomplishments.",
    href: "#projects",
    image: enc(
      "/images/projects/FEATURED/MHD_FEATURED_CGR | CANEPA EXHIBITION_HERO CARD.jpg"
    ),
    imageAlt:
      "CGR Canepa Exhibition hero card with Chip Ganassi Racing anniversary posters",
    featured: true,
    slides: [
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CGR CANEPA EXHIBITION_01 KYFFIN SIMPSON.jpg"
        ),
        title: "Kyffin Simpson",
        subtitle: "Exhibition Poster",
        caption:
          "A bold exhibition poster featuring custom typography and dynamic composition to introduce one of Chip Ganassi Racing's emerging talents.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CGR CANEPA EXHIBITION_02 SCOTT DIXON.jpg"
        ),
        title: "Scott Dixon",
        subtitle: "Commemorative Poster",
        caption:
          "Celebrating six-time INDYCAR champion Scott Dixon through striking typography and premium vehicle visualization.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CGR CANEPA EXHIBITION_03 ALEX PALOU.jpg"
        ),
        title: "Alex Palou",
        subtitle: "Championship Poster",
        caption:
          "An energetic championship-inspired poster highlighting Alex Palou's success with bold color, graphic storytelling, and dynamic composition.",
      },
      {
        src: enc(
          "/images/projects/FEATURED/MHD_FEATURED_CGR CANEPA EXHIBITION_04 35th ANNIVERSARY.jpg"
        ),
        title: "35th Anniversary Collection",
        subtitle: "Signature Campaign Poster",
        caption:
          "The campaign's signature commemorative poster celebrating 35 years of Chip Ganassi Racing through a unified display of championship-winning liveries.",
      },
    ],
  },
  {
    slug: "championship-poster-collection",
    title: "Championship Poster Collection",
    subtitle: "Commemorating INDYCAR Titles",
    role: "Senior Graphic Designer",
    shortDescription:
      "Championship posters commemorating NTT INDYCAR SERIES titles for Chip Ganassi Racing.",
    description:
      "A series of championship posters created for Chip Ganassi Racing to commemorate NTT INDYCAR SERIES titles and milestone achievements. Each piece balances bold typography, dynamic vehicle imagery, and championship storytelling to celebrate the team's legacy while maintaining a consistent visual identity across multiple championship seasons.",
    href: "#projects",
    image: enc(
      "/images/projects/CHIP GANASSI RACING_CHAMPIONSHIPS COLLECTION/MHD_CGR CHAMPIONSHIPS COLLECTION_CARD_HERO.jpg"
    ),
    imageAlt:
      "Chip Ganassi Racing championship poster collection card hero",
    slides: [
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_CHAMPIONSHIPS COLLECTION/2020.DIXON.INDYCAR.CHAMP.POSTER.MH.jpg"
        ),
        title: "2020 Championship",
        caption:
          "Celebrating Scott Dixon's sixth NTT INDYCAR SERIES championship with bold typography and dynamic motorsports-inspired composition.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_CHAMPIONSHIPS COLLECTION/2021.CGR.PALOU.INDYCAR.CHAMPIONSHIP.POSTER.PRINT.jpg"
        ),
        title: "2021 Championship",
        caption:
          "Commemorating Alex Palou's first series title through modern typography, layered graphics, and championship storytelling.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_CHAMPIONSHIPS COLLECTION/2023.CGR.INDYCAR.CHAMPIONSHIP_POSTER_FINAL.jpg"
        ),
        title: "2023 Championship",
        caption:
          "Designed to honor Chip Ganassi Racing's 15th INDYCAR championship with a dramatic editorial-style composition celebrating Alex Palou's title season and was printed on chrome for a great effect.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_CHAMPIONSHIPS COLLECTION/2024_16x Indycar Champions_Lobby Poster_PRINT_1MH.jpg"
        ),
        title: "2024 Championship",
        caption:
          "An organization-focused championship poster highlighting the Astor Challenge Cup and Chip Ganassi Racing's enduring legacy of success.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_CHAMPIONSHIPS COLLECTION/2025_17xIndycar Champion_TEAM POSTER_INTERNAL TEAM POSTER.png"
        ),
        title: "2025 Championship",
        caption:
          "Celebrating Alex Palou's fourth championship and Chip Ganassi Racing's seventeenth title through a bold, premium commemorative design.",
      },
    ],
  },
  {
    slug: "indycar-visual-renders",
    title: "IndyCar Visual Renders",
    subtitle: "High-Fidelity Livery Concepts",
    role: "Senior Graphic Designer",
    shortDescription:
      "High-fidelity 3D livery concepts that combine branding, color, typography, and sponsor placement into race-winning identities.",
    description:
      "Created to communicate both design intent and real-world application, these concepts combine branding, color, typography, and sponsor placement into cohesive race-winning identities. High-fidelity 3D visualization enables every livery to be evaluated across multiple perspectives before production. Race car liveries demand more than striking graphics—they must perform at speed, from every angle, and within the constraints of a complex vehicle surface and be both visually compelling and production-ready.",
    href: "#projects",
    image: enc(
      "/images/projects/INDYCAR VISUAL RENDERS/MHD_INDYCAR VISUAL RENDERS_HERO CARD.jpg"
    ),
    imageAlt: "IndyCar visual renders card hero",
    slides: [
      {
        src: enc("/images/projects/INDYCAR VISUAL RENDERS/OVERHEAD.jpg"),
        title: "SOLO",
        caption:
          "Developed a complete livery concept balancing sponsor integration, color hierarchy, and vehicle geometry.",
      },
      {
        src: enc("/images/projects/INDYCAR VISUAL RENDERS/LH HIGH 3:4.jpg"),
        title: "SOLO",
        caption:
          "Visualized the final livery from a dynamic perspective to evaluate proportion, flow, and overall brand presence.",
      },
      {
        src: enc(
          "/images/projects/INDYCAR VISUAL RENDERS/REAR WING FLAP FOCUS.jpg"
        ),
        title: "SOLO",
        caption:
          "Refined graphic transitions and surface detailing to ensure visual impact across complex aerodynamic forms.",
      },
      {
        src: enc("/images/projects/INDYCAR VISUAL RENDERS/LH_SIDE.jpg"),
        title: "Sunoco",
        caption:
          "Designed a heritage-inspired livery that reinforces sponsor recognition through bold color blocking and clean graphic hierarchy.",
      },
      {
        src: enc("/images/projects/INDYCAR VISUAL RENDERS/REAR_LOW_QRTR.jpg"),
        title: "Sunoco",
        caption:
          "Showcased how the livery wraps seamlessly across the chassis, engine cover, and rear wing.",
      },
      {
        src: enc("/images/projects/INDYCAR VISUAL RENDERS/REAR 3 QRTR.jpg"),
        title: "OpenAI",
        caption:
          "Created a modern, minimalist livery that emphasizes sponsor visibility while complementing the INDYCAR platform. Use of a rendering program allows me to showcase the difference in proposed materials: gloss and chrome on matte.",
      },
      {
        src: enc("/images/projects/INDYCAR VISUAL RENDERS/left_side2.jpg"),
        title: "Journey Rewards",
        caption:
          "Explored bold color, typography, and graphic transitions to create a distinctive, high-energy race car identity by taking cues from the partners style guide.",
      },
    ],
  },
  {
    slug: "season-victory-poster-series",
    title: "Season Victory Poster Series",
    subtitle: "Celebrating NTT INDYCAR SERIES Wins",
    role: "Senior Graphic Designer",
    shortDescription:
      "A season-long campaign celebrating race wins throughout the NTT INDYCAR SERIES.",
    description:
      "A season-long campaign celebrating race wins throughout the NTT INDYCAR SERIES. Each poster was designed within a flexible visual system that balanced consistency with the unique story of every event—incorporating bold typography, dynamic photography, team branding, and track-specific details to capture the energy and significance of each victory. The evolving series became a recognizable extension of Chip Ganassi Racing's visual identity across digital platforms, internal communications, and fan engagement.",
    href: "#projects",
    image: enc(
      "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/MHD_CGR SEASON VICTORY POSTER SERIES_HERO CARRD.jpg"
    ),
    imageAlt:
      "Chip Ganassi Racing season victory poster series card hero — St. Petersburg WIN",
    slides: [
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/263.IC.ST.PETE.10 CAR.jpg"
        ),
        title: "St. Petersburg",
        caption:
          "Commemorating the season-opening victory with bold typography and vibrant, high-energy composition.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/264.IC.THERMAL.10 CAR.png"
        ),
        title: "The Thermal Club",
        caption:
          "Celebrating a breakthrough win with a clean editorial layout inspired by the California desert landscape.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/265.IC.BARBER.10 CAR.png"
        ),
        title: "Barber Motorsports Park",
        caption:
          "Capturing a dominant performance through dynamic composition, layered typography, and race-focused storytelling.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/266.IC.INDY GP.10 CAR.png"
        ),
        title: "Indianapolis Grand Prix",
        caption:
          "Honoring a pivotal Indianapolis victory with bold graphics that reflect the prestige of racing at the Brickyard.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/267.IC.INDIANAPOLIS 500.10 CAR_INTERNAL TEAM POSTER.png"
        ),
        title: "Indianapolis 500",
        caption:
          "Created to celebrate one of motorsport's greatest achievements, blending emotion, team pride, and iconic imagery.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/268.IC.ROAD AMERICA.10 CAR_INTERNAL TEAM POSTER.png"
        ),
        title: "Road America",
        caption:
          "Highlighting another championship-defining victory through bold typography and dramatic race photography.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/269.IC.MID OHIO.9 CAR_INTERNAL TEAM POSTER.png"
        ),
        title: "Mid-Ohio",
        caption:
          "Designed to commemorate Scott Dixon's victory with a clean, modern composition that reinforces the team's winning legacy.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_POSTER COLLECTION/270.IC.IOWA 2.10 CAR_INTERNAL TEAM POSTER.png"
        ),
        title: "Iowa Speedway",
        caption:
          "Celebrating a commanding short-track performance with energetic typography and vibrant championship branding.",
      },
    ],
  },
  {
    slug: "monument-signage",
    title: "Monument Signage",
    subtitle: "Landmark Entrance Concepts",
    role: "Senior Graphic Designer",
    shortDescription:
      "Custom monument sign concepts for residential communities, commercial properties, and public spaces.",
    description:
      "A collection of custom monument sign concepts developed for residential communities, commercial properties, and public spaces. Each project balances architectural aesthetics, material selection, fabrication requirements, and environmental context to create durable landmark signage that strengthens brand identity and enhances the visitor experience.",
    href: "#projects",
    image: enc(
      "/images/projects/MONUMENT SIGNAGE/MHD_MONUMENT SIGNAGE_HERO CARD.jpg"
    ),
    imageAlt: "Monument signage collection card hero",
    slides: [
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_The PARK at Eagle Creek_1.png"
        ),
        title: "The Park at Eagle Creek — Concept 1",
        caption:
          "Developed a contemporary monument concept that combines bold typography, dimensional construction, and architectural materials.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_The PARK at Eagle Creek_2.png"
        ),
        title: "The Park at Eagle Creek — Concept 2",
        caption:
          "An alternate monument solution exploring refined proportions, layered materials, and enhanced visual presence.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_The Lakes_Monument_1.png"
        ),
        title: "The Lakes — Concept 1",
        caption:
          "Designed a clean monument identity that integrates architectural materials with illuminated branding for maximum visibility.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_The Lakes_Monument_2.png"
        ),
        title: "The Lakes — Concept 2",
        caption:
          "Explored dimensional lettering and premium material finishes to create a distinctive community entrance experience.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_The Haverly at Stone Mountain_1.png"
        ),
        title: "The Haverly at Stone Mountain — Concept 1",
        caption:
          "Created a sculptural monument concept that blends custom forms, dimensional signage, and natural materials into a landmark feature.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_The Haverly at Stone Mountain_2.png"
        ),
        title: "The Haverly at Stone Mountain — Concept 2",
        caption:
          "Developed a modern monument system emphasizing clean geometry, architectural detailing, and fabrication-ready construction.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_Jamestown at St Matthews_1.png"
        ),
        title: "Jamestown at St. Matthews",
        caption:
          "Designed a welcoming residential monument that balances timeless typography with traditional architectural elements.",
      },
      {
        src: enc(
          "/images/projects/MONUMENT SIGNAGE/SIGNAGE_Stafford Pointe_1.png"
        ),
        title: "Stafford Pointe",
        caption:
          "Created a cohesive monument and directional signage system that reinforces brand identity throughout the property.",
      },
    ],
  },
  {
    slug: "vector-illustration-collection",
    title: "Vector Illustration Collection",
    subtitle: "Fully Illustrated Motorsports Posters",
    role: "Senior Graphic Designer",
    shortDescription:
      "Motorsports posters built entirely in Adobe Illustrator from scalable vector artwork.",
    description:
      "A collection of motorsports posters created entirely in Adobe Illustrator, with every vehicle, graphic element, and composition built from vector artwork. Combining technical precision with bold typography and dynamic layouts, each piece demonstrates scalable illustration, brand consistency, and high-impact visual storytelling across multiple racing series.",
    href: "#projects",
    image: enc(
      "/images/projects/CHIP GANASSI RACING_VECTOR ART/MHD_CGR VECTOR ILLUSTRATION COLLECTION_HERO CARD.jpg"
    ),
    imageAlt:
      "Chip Ganassi Racing vector illustration collection card hero",
    slides: [
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/18.24@DAYTONA WIN.POSTER.V2.POSTER.PRINT-01.jpg"
        ),
        detailSrc: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/18.24@DAYTONA WIN.POSTER.V2.POSTER.PRINT-01_DETAIL.png"
        ),
        title: "Rolex 24 at Daytona",
        caption:
          "Commemorating Chip Ganassi Racing's milestone 67th victory through a fully illustrated composition inspired by classic motorsports poster design.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/238.IMSA.SEBRING.WIN.02 Car.PRINT.MH.jpg"
        ),
        detailSrc: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/238.IMSA.SEBRING.WIN.02 Car.PRINT.MH_DETAIL.png"
        ),
        title: "12 Hours of Sebring",
        caption:
          "Celebrating endurance racing success with a dynamic vector illustration that captures the speed and intensity of Sebring's iconic event.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/239.IMSA.LONG BEACH.WIN.01 Car.1MH.jpg"
        ),
        detailSrc: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/239.IMSA.LONG BEACH.WIN.01 Car.1MH_DETAIL.png"
        ),
        title: "Long Beach Victory",
        caption:
          "Highlighting a street course victory through bold perspective, clean geometric typography, and detailed vector illustration.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/WIN 247_INDY GP 1_Palou_POSTER_PRINT.jpg"
        ),
        detailSrc: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/WIN 247_INDY GP 1_Palou_POSTER_PRINT_DETAIL.png"
        ),
        title: "Indianapolis Grand Prix",
        caption:
          "Blending precision illustration with bold editorial typography to commemorate a landmark Indianapolis victory.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/WIN 254_IC_10_PORTLAND_POSTER.jpg"
        ),
        detailSrc: enc(
          "/images/projects/CHIP GANASSI RACING_VECTOR ART/WIN 254_IC_10_PORTLAND_POSTER_DETAIL.png"
        ),
        title: "Grand Prix of Portland",
        caption:
          "Created to celebrate a championship-clinching performance with clean vector artwork and a bold, modern racing aesthetic.",
      },
    ],
  },
  {
    slug: "branded-wayfinding-system",
    title: "Branded Wayfinding System",
    subtitle: "Farm Heritage Trail",
    role: "Senior Graphic Designer",
    shortDescription:
      "A complete environmental branding system for the City of Lebanon's Farm Heritage Trail.",
    description:
      "Designed as a complete environmental branding system for the City of Lebanon's Farm Heritage Trail, this project unifies identity, wayfinding, trail markers, regulatory signage, and architectural gateway elements into a cohesive user experience. Every component was developed to strengthen the trail's visual identity while improving navigation, durability, and consistency throughout the public space.",
    href: "#projects",
    image: enc(
      "/images/projects/BRANDED WAYFINDING SYSTEM/MHD_BRANDED WAYFINDING SYSTEM_HERO CARD.jpg"
    ),
    imageAlt: "Branded wayfinding system card hero — Farm Heritage Trail",
    slides: [
      {
        src: enc(
          "/images/projects/BRANDED WAYFINDING SYSTEM/Farm Heritage Trail_Logo.jpg"
        ),
        title: "Farm Heritage Trail Identity",
        caption:
          "Developed the primary visual identity that established the foundation for the trail's environmental branding system.",
      },
      {
        src: enc(
          "/images/projects/BRANDED WAYFINDING SYSTEM/Entry Arch.jpg"
        ),
        title: "Gateway Entry Arch",
        caption:
          "Designed an iconic gateway structure that creates a memorable arrival experience while reinforcing the trail's identity.",
      },
      {
        src: enc(
          "/images/projects/BRANDED WAYFINDING SYSTEM/Trail Signage_1.jpg"
        ),
        title: "Primary Trail Signage",
        caption:
          "Created the primary wayfinding marker to provide clear navigation and establish a consistent visual language throughout the trail.",
      },
      {
        src: enc(
          "/images/projects/BRANDED WAYFINDING SYSTEM/Share the Road Sign.jpg"
        ),
        title: "Regulatory Signage",
        caption:
          "Integrated branded safety and regulatory signage to improve usability while maintaining a cohesive environmental identity.",
      },
      {
        src: enc(
          "/images/projects/BRANDED WAYFINDING SYSTEM/Trail Signage_3.jpg"
        ),
        title: "Wayfinding Family",
        caption:
          "Developed a scalable system of directional, informational, and identification signs to create a unified visitor experience.",
      },
      {
        src: enc(
          "/images/projects/BRANDED WAYFINDING SYSTEM/Trail Signage_4.jpg"
        ),
        title: "Trail Marker System",
        caption:
          "Designed branded trail markers and mile indicators that enhance navigation while reinforcing the Farm Heritage Trail identity.",
      },
    ],
  },
  {
    slug: "cgr-35th-anniversary-campaign",
    title: "CGR Commemorative Identity",
    subtitle: "CGR 35th Anniversary Year Campaign",
    role: "Senior Graphic Designer",
    shortDescription:
      "A commemorative identity for Chip Ganassi Racing's 35th anniversary season.",
    description:
      "Created to commemorate Chip Ganassi Racing's 35th anniversary, this identity balances the organization's established visual heritage with a refined, modern execution. The final mark was designed for versatility across race cars, apparel, digital media, merchandise, and special event branding. The design includes 16 stars, highlighting CGR's illustrious Indycar Series career throughout the last three decades.",
    href: "#projects",
    image: enc(
      "/images/projects/CHIP GANASSI RACING_35th ANNIVERSARY YEAR CAMPAIGN/MHD_CGR 35th ANNIVERSARY LOGO_STROYBOARD.png"
    ),
    imageAlt:
      "Chip Ganassi Racing 35th anniversary campaign card hero with Alex Palou victory celebration",
    slides: [
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_35th ANNIVERSARY YEAR CAMPAIGN/MHD_CGR 35th ANNIVERSARY LOGO_CONCEPTING.png"
        ),
        title: "Concept Development",
        caption:
          "Exploring multiple identity directions to create a mark that honors 35 years of racing history while remaining unmistakably Chip Ganassi Racing.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_35th ANNIVERSARY YEAR CAMPAIGN/MHD_CGR 35th ANNIVERSARY LOGO_FINALS.png"
        ),
        title: "Final Identity",
        caption:
          "The selected anniversary mark, designed for clarity, versatility, and seamless integration across every brand touchpoint.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_35th ANNIVERSARY YEAR CAMPAIGN/CGR_SUITE_WALL.png"
        ),
        title: "Brand Applications",
        caption:
          "Applying the identity across digital, environmental, and promotional assets to ensure consistency throughout the anniversary campaign.",
      },
      {
        src: enc(
          "/images/projects/CHIP GANASSI RACING_35th ANNIVERSARY YEAR CAMPAIGN/MHD_CGR 35th ANNIVERSARY_WALLPAPERS & SCREENS.png"
        ),
        title: "Campaign Assets",
        caption:
          "Extending the anniversary identity across wallpapers, commemorative graphics, and milestone celebrations to reinforce a unified campaign experience.",
      },
    ],
  },
  {
    slug: "motion-design-animation",
    title: "Motion Design & Animation",
    subtitle: "Animated Brand Storytelling",
    shortDescription:
      "Motion graphics and video content for social, events, and broadcast.",
    description:
      "A collection of animated content created to extend brand storytelling beyond static design. Combining motion graphics, typography, 3D assets, sound, and video editing, these projects were developed to engage fans, celebrate milestone moments, and deliver high-impact digital content across social media, event presentations, and broadcast platforms.",
    href: "#projects",
    image: enc(
      "/images/projects/VIDEO SHORTS/MHD_MOTION DESIGN & ANIMATION_HERO CARD.png"
    ),
    imageAlt: "Motion design and animation collection card hero",
    slides: [
      {
        src: enc(
          "/images/projects/VIDEO SHORTS/500 Party Video Loop_1 Hero.png"
        ),
        videoSrc: enc(
          "/images/projects/VIDEO SHORTS/500 Party Video Loop_1.mp4"
        ),
        loop: true,
        title: "CGR Indianapolis 500 Party",
        caption:
          "Produced a looping motion graphic that acted as a segway between Chip Ganassi Racing Indianapolis 500 highlight clips for a live event and digital presentation.",
      },
      {
        src: enc("/images/projects/VIDEO SHORTS/SEASON OPENER_1 Hero.png"),
        videoSrc: enc("/images/projects/VIDEO SHORTS/SEASON OPENER_1.mp4"),
        title: "Season Opener Campaign",
        caption:
          "Developed a high-energy promotional video combining motion graphics, typography, and animation to launch the INDYCAR season and build fan engagement.",
      },
      {
        src: enc(
          "/images/projects/VIDEO SHORTS/BLUE RIVER TRENDS INTRO_1_1 Hero.png"
        ),
        videoSrc: enc(
          "/images/projects/VIDEO SHORTS/BLUE RIVER TRENDS INTRO_1_1.mp4"
        ),
        title: "Blue River Trends Brand Intro",
        caption:
          "Created an animated brand introduction that establishes the visual identity and personality of the Blue River Trends apparel brand.",
      },
    ],
  },
  {
    slug: "selected-works",
    title: "Selected Works",
    subtitle: "Branding, Print & Visual Communication",
    shortDescription:
      "A curated collection spanning branding, print, environmental graphics, digital media, and illustration.",
    description:
      "A curated collection of projects spanning branding, print, environmental graphics, digital media, illustration, and visual communication. While varied in scope, each piece reflects the same commitment to thoughtful design, technical execution, and creating impactful visual solutions.",
    href: "#projects",
    image: enc(
      "/images/projects/SELECTED WORKS/MHD_SELECTED WORKS_HERO CARD.jpg"
    ),
    imageAlt: "Selected works collection card hero",
    slides: [
      {
        src: enc(
          "/images/projects/SELECTED WORKS/250 Wins.15x4.Banner.jpg"
        ),
        title: "250 Team Wins",
        caption:
          "Created to commemorate Chip Ganassi Racing's 250th all-time victory through bold typography and milestone-driven storytelling.",
        imageStyle: {
          width: "calc(100% - 20px)",
          maxWidth: "calc(100% - 20px)",
          height: "auto",
        },
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/Selected Works_CGR Driver Hero Cards.png"
        ),
        title: "CGR Driver Hero Card Collection",
        caption:
          "Developed a cohesive hero card collection for Chip Ganassi Racing drivers through dynamic layouts and engaging visual content.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/Selected Works_Scott Dixon 53 Wins.png"
        ),
        title: "53 INDYCAR Wins",
        caption:
          "Designed a multi-piece campaign honoring Scott Dixon's record-setting career with editorial-inspired graphics and statistical storytelling.",
      },
      {
        src: enc("/images/projects/SELECTED WORKS/319_STARTS.png"),
        title: "Scott Dixon 319 Starts",
        caption:
          "Produced a stylized commemorative graphic celebrating one of INDYCAR's most accomplished drivers through illustration and layered composition.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/PNC POSTER.DIXON.500 POLE.jpg"
        ),
        title: "Scott Dixon 2022 500 Pole Win",
        caption:
          "Created a pole position winning graphic combining photography, typography, and race highlights into a compelling visual narrative.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/Selected Works_2023 Championship Wallpapers.png"
        ),
        title: "2023 Internal Championship Graphics",
        caption:
          "Computer and phone background/screen saver graphics celebrating a long line of historic seasons for Chip Ganassi Racing and the start of a promising career for Alex Palou.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/Selected Works_2024 Championship Wallpapers.png"
        ),
        title: "2024 Internal Championship Graphics",
        caption:
          "Another celebration for a championship season as Alex Palou and Chip Ganassi Racing continues their legacy. Created a screen background/saver for team members to use.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/Selected Works_2025 Championship Wallpapers.png"
        ),
        title: "2025 Internal Championship Graphics",
        caption:
          "Created a milestone celebration highlighting Alex Palou and Chip Ganassi Racing's continued championship legacy for team members to display on phone or computer screens.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/236.IC.NASHVILLE.WIN.ERICSSON.POSTER.PRINT.jpg"
        ),
        title: "Marcus Ericsson Victory",
        caption:
          "Designed a race-winning celebration graphic capturing the energy and excitement of a breakthrough victory. Some inside strategic verbiage and background graphics capture the high flying feet and accomplishment.",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/Selected Works_CGR Long Beach Sweep.png"
        ),
        title: "Long Beach Sweep",
        caption:
          "Developed a race weekend campaign commemorating Chip Ganassi Racing's dominant performance at Long Beach across Indycar and IMSA series. Included a fun little easter egg...Can you find it?",
      },
      {
        src: enc(
          "/images/projects/SELECTED WORKS/2022.PNC BANK.NASHVILLE PARTY INVITE.LETTERPRESS.V1.jpg"
        ),
        title: "CGR Music City Grand Prix Private Party Flyer",
        caption:
          "Created a vintage-inspired commemorative poster based on local art production with bold retro styling.",
      },
    ],
  },

];

/** Home featured cards — up to 3; reserved for upcoming standalone projects */
export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured).slice(0, 3);

/** Projects carousel — excludes featured/home-only entries */
export const GALLERY_PROJECTS = PROJECTS.filter((p) => !p.featured);

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index < 0) return { prev: null, next: null, index: -1 };
  return {
    prev: PROJECTS[index - 1] ?? null,
    next: PROJECTS[index + 1] ?? null,
    index,
  };
}
