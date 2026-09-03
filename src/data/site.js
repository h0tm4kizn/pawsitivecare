import {
  ShieldCheck,
  Scan,
  CalendarCheck,
  Receipt,
  PackageCheck,
  WifiOff,
  Users,
  Scissors,
  Hotel,
  Sun,
  Activity,
  Layers,
  FileText,
  Search,
  ExternalLink,
  GraduationCap
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

export const heroData = {
  tagline: "Species-Adaptive Pet Management Platform",
  title: "Every Pet Deserves Pawsitive Care.",
  subheading:
    "A web-based platform built to manage pet records, appointments, and services. Verify pet identity using dog nose print and cat facial recognition while keeping grooming, hotel, and daycare records in one central database.",
  primaryAction: "Contact Us",
  secondaryAction: "Learn More",
};

export const overviewData = {
  heading: "Centralized Pet Management",
  body: "PawsitiveCare replaces manual paper logs and spreadsheets with a single digital system for pet care facilities. The platform links pet profiles, owner information, service histories, and scheduled visits to a species-adaptive biometric module with continuous offline WA-SQLite support.",
  image: "/assets/images/img1.webp",
  highlights: [
    {
      title: "Centralized Database",
      desc: "Connects pet demographics, owner contacts, and medical histories in unified accounts.",
      icon: Layers,
    },
    {
      title: "Biometric Identity Support",
      desc: "Supports quick lookup during check-in using species-adaptive feature recognition.",
      icon: Scan,
    },
    {
      title: "Offline Continuity",
      desc: "Uses PowerSync and WA-SQLite to enable staff access to loaded records during outages.",
      icon: WifiOff,
    },
  ],
};

export const aboutData = {
  heading: "About PawsitiveCare",
  subheading: "Centralized Pet Management & Identity Verification",
  body: "PawsitiveCare replaces manual paper logs and spreadsheets with a single digital system for pet care facilities. The platform links pet profiles, owner information, service histories, and scheduled visits to a species-adaptive biometric module with continuous offline WA-SQLite support.",
  aboutImage: "/assets/images/petspc.webp",
  biometrics: {
    heading: "Species-Adaptive Pet Identification",
    subheading: "Non-Invasive Verification for Dogs and Cats",
    architecture: "Siamese Neural Network with EfficientNetV2B0 feature extraction.",
    approach: "Compares visual feature embeddings to calculate similarity scores rather than fixed classification labels.",
    engineImage: "/assets/images/species-adaptive-pets.webp",
    workflowImage: "/assets/images/scanpet.webp",
    methods: [
      {
        species: "Dogs",
        method: "Nose Print Recognition",
        detail: "Captures macro nose grain patterns for canine identity verification.",
        tag: "Canine Verification",
      },
      {
        species: "Cats",
        method: "Facial Recognition",
        detail: "Analyzes feline facial landmarks and geometry for identity verification.",
        tag: "Feline Verification",
      },
    ],
  },
};

export const serviceModules = [
  {
    id: "grooming",
    title: "Grooming",
    description: "Log pre-service physical assessments, pet coat conditions, styling preferences, and completed treatments.",
    icon: Scissors,
    color: "from-amber-500 to-orange-500",
    features: [
      "Coat condition & skin physical assessment logging",
      "Styling preferences, bath, and nail trim records",
      "Timestamped staff treatment logs",
    ],
  },
  {
    id: "hotel",
    title: "Pet Hotel",
    description: "Record check-in and check-out dates, kennel assignments, feeding schedules, and daily pet status notes.",
    icon: Hotel,
    color: "from-blue-500 to-indigo-600",
    features: [
      "Check-in and check-out date tracking",
      "Kennel & suite room assignment mapping",
      "Dietary preferences & status updates",
    ],
  },
  {
    id: "daycare",
    title: "Daycare",
    description: "Track daily arrivals, departures, group assignments, and playtime observations.",
    icon: Sun,
    color: "from-emerald-500 to-teal-600",
    features: [
      "Real-time daily arrival and departure logs",
      "Playgroup size and temperament assignments",
      "Behavioral observation notes",
    ],
  },
];

export const clientDeploymentData = {
  heading: "Target Pilot Partner",
  clientName: "The Fur Club Pet Station",
  location: "San Juan City, Metro Manila",
  subtext: "Serving as the initial deployment beneficiary for PawsitiveCare.",
  services: ["Grooming", "Pet Hotel", "Daycare"],
  description:
    "Designed in collaboration with The Fur Club Pet Station to digitize daily operations across their primary service offerings—combining online appointment booking, digital pet assessment logs, and species-adaptive identity verification.",
  image: "/assets/images/tfc-land.webp",
  bgPattern: "/assets/images/bg_pattern.webp",
  platformUrl: "https://thefurclub-pawsitivecare.vercel.app/",
  buttonLabel: "View Client Platform",
};

export const platformCapabilities = [
  {
    title: "Pet & Owner Records",
    desc: "Centralized health, assessment, and contact profiles.",
    icon: ShieldCheck,
  },
  {
    title: "Appointment Scheduling",
    desc: "Digital booking workflows for staff and pet owners.",
    icon: CalendarCheck,
  },
  {
    title: "Internal Payment Tracking",
    desc: "Logging transaction amounts, reference numbers, and statuses.",
    icon: Receipt,
  },
  {
    title: "Configurable Inventory",
    desc: "Optional tracking for pet supplies with module toggle.",
    icon: PackageCheck,
    isConfigurable: true,
  },
  {
    title: "Offline Data Sync",
    desc: "Local WA-SQLite storage powered by PowerSync.",
    icon: WifiOff,
  },
  {
    title: "Role-Based Portals",
    desc: "Access levels for Administrators, Staff, and Pet Owners.",
    icon: Users,
  },
];

export const teamData = {
  heading: "Development Team",
  institution: "Polytechnic University of the Philippines – San Juan Campus",
  program: "Bachelor of Science in Information Technology",
  members: [
    {
      name: "Renielyn B. Lenon",
      role: "Lead Architect & ML Engineer",
      details: "Led full-stack architecture, platform integration, and biometric ML engine development.",
      avatar: "/assets/images/Ren.webp",
      linkedin: "https://www.linkedin.com/in/renielyn-blenon/",
    },
    {
      name: "Krissha Rhane R. Monte",
      role: "Frontend Developer",
      details: "UI/UX component engineering, responsive layouts, and design systems.",
      avatar: "/assets/images/Krissha.webp",
      linkedin: "https://www.linkedin.com/in/krissha-monte-2a254a3aa/",
    },
    {
      name: "Lyeanne D. Gadiano",
      role: "Frontend Developer",
      details: "User interface styling, portal drawer navigation, and accessible design.",
      avatar: "/assets/images/Lyeanne.webp",
      linkedin: "https://www.linkedin.com/in/lyeanne-gadiano-491354311/",
    },
    {
      name: "Daniecy G. Calica",
      role: "Database Administrator & Documentation",
      details: "Data modeling, PowerSync offline configuration, and documentation.",
      avatar: "/assets/images/Daniecy.webp",
      linkedin: "https://www.linkedin.com/in/daniecy-calica-400a14251/",
    },
  ],
};

export const faqData = [
  {
    question: "How does Species-Adaptive Pet Identification verify pets?",
    answer:
      "The system uses dog nose prints and cat facial recognition through a Siamese Neural Network with EfficientNetV2B0, comparing image embeddings against stored records to verify identity.",
  },
  {
    question: "Can records be accessed without internet connectivity?",
    answer:
      "Yes. PowerSync and local WA-SQLite store previously synchronized data locally so staff can continue referencing records during network interruptions.",
  },
  {
    question: "Does the platform process third-party payment gateways?",
    answer:
      "No. Payment recording is designed for internal tracking of payment statuses and reference numbers.",
  },
];

export const footerData = {
  contactEmail: "askpawsitivecare@gmail.com",
  portals: ["Administrator", "Staff", "Pet Owner"],
  copyright: "© 2026 PawsitiveCare. All rights reserved.",
};
