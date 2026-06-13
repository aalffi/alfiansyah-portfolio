export type ProfilePhotoRounded =
  | "full"
  | "3xl"
  | "2xl"
  | "xl"
  | "lg"
  | "none";

export type ProfilePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  rounded: ProfilePhotoRounded;
  priority: boolean;
  sizes?: string;
};

export const profile = {
  name: "Fachrudin Nur Alfiansyah",
  tagline:
    "Information Systems graduate & backend engineer who blends solid software architecture with a growing focus on Data & AI engineering — building fast, reliable, cloud-native applications.",
  location: "Indonesia",
  status: "Open to new opportunities",
  highlights: ["TypeScript", "Express", "Google Cloud", "REST API"],
  // To swap the photo, replace `public/profile.png` and update the `width`/`height` below to match the new file's actual pixel dimensions.
  photo: {
    src: "/profile.png",
    alt: "Fachrudin Nur Alfiansyah",
    width: 423,
    height: 590,
    rounded: "2xl",
    priority: true,
    sizes: "(min-width: 768px) 206px, 137px",
  } satisfies ProfilePhoto,
};

export const academic = [
  {
    institution: "Gunadarma University",
    degree: "Bachelor of Information Systems",
    period: "2021 – 2025",
    details: "GPA 3.78/4.00",
  },
  {
    institution: "Bangkit Academy 2024 by Google, GoTo, Traveloka",
    degree: "Cloud Computing Cohort (Student Participant)",
    period: "Feb 2024 – Jun 2024",
    details: "Status: Ahead of Schedule",
  },
];

export const experiences = [
  {
    role: "Programmer",
    organization: "Website E-Learning SMKN 5 Bekasi",
    period: "Oct 2024 – Dec 2024",
    bullets: [
      "Mengembangkan arsitektur frontend & backend untuk platform e-learning sekolah yang tailored, dengan fokus performa & responsivitas.",
      "Membangun sistem kuis & evaluasi otomatis dengan sequential learning checkpoint (siswa harus menuntaskan materi & video praktik sebelum membuka assessment).",
    ],
  },
  {
    role: "Program Support Intern",
    organization: "KOMINFO",
    period: "Aug 2024 – Oct 2024",
    bullets: [
      "Membantu staf penuh waktu menjalankan tugas harian & menyelenggarakan acara terkait inisiatif ekonomi digital Indonesia.",
      "Mengembangkan skill komunikasi sektor publik, koordinasi acara, & implementasi kebijakan digital.",
    ],
  },
  {
    role: "Cloud & Backend Engineer",
    organization: "Product Based Capstone, Bangkit Academy 2024",
    period: "2024",
    bullets: [
      "Merancang & membangun REST API untuk aplikasi pencari kos 'Kostify' menggunakan Express.",
      "Mengintegrasikan model ML di Cloud Run & deploy backend ke App Engine untuk produksi penuh.",
    ],
  },
];

export const techStack = {
  "Languages & Web": ["Java", "JavaScript", "TypeScript", "HTML", "CSS"],
  "Backend & Frameworks": ["Express", "Hapi", "REST API"],
  "Cloud & Data/AI Tools": ["Google Cloud Platform", "Cloud Run", "App Engine", "ML Model Integration"],
  Tools: ["Git/GitHub", "VS Code", "Microsoft Office", "Canva"],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  category?: string;
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "E-Learning Platform",
    description:
      "Platform e-learning sekolah (SMKN 5 Bekasi) dengan sistem kuis otomatis & sequential learning checkpoint.",
    tags: ["Full-stack", "JavaScript", "REST API"],
    image: "/E-learning.JPG",
    category: "Academic Project",
  },
  {
    title: "Kostify",
    description:
      "Aplikasi pencari kos dengan REST API (Express), integrasi model ML di Cloud Run, deploy di App Engine.",
    tags: ["Express", "GCP", "ML", "Backend"],
    image: "/Kostify.jpg",
    category: "Capstone",
  },
  {
    title: "Vibe Finance Project",
    description:
      "Aplikasi pencatat dan pemantau keuangan pribadi (finance tracker) berbasis web yang dirancang dengan antarmuka minimalis, modern, dan interaktif. Terinspirasi dari estetika aplikasi fintech premium seperti Apple Card dan Revolut, memadukan kemudahan pelacakan transaksi dengan visualisasi data keuangan yang interaktif menggunakan grafik dinamis.",
    tags: ["Next.js", "TypeScript"],
    image: "/VibeFinance.JPG",
    category: "Personal",
  },
  {
    title: "Focus Vibe Project",
    description:
      "Aplikasi produktivitas berbasis web yang menggabungkan Pomodoro Timer interaktif dengan Ambient Sound Board Mixer. Dirancang dengan estetika minimalis bernuansa hangat dark-mode lofi, membantu pengguna menjaga fokus dan ketenangan saat bekerja atau belajar melalui integrasi audio dinamis dan pelacakan statistik harian secara real-time.",
    tags: ["Next.js", "TypeScript"],
    image: "/FocusVibe.JPG",
    category: "Personal",
  },
];

export const certifications = [
  {
    name: "BNSP Data Analyst",
    year: "2025",
    credentialUrl: "https://drive.google.com/file/d/1o-2BnUiXOSYaiX4MFpAxyCjEA1zaPbi9/view?usp=sharing",
  },
  {
    name: "Google IT Support Specialization",
    year: "2024",
    credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/NHPT77VQD93A",
  },
  {
    name: "System Administration and IT Infrastructure Services",
    year: "2024",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/Y77LCEM6BPDG",
  },
  {
    name: "Becoming a Google Cloud Engineer",
    year: "2024",
    credentialUrl: "https://www.dicoding.com/certificates/98XWLVO30ZM3",
  },
  {
    name: "Build Back-End with Google Cloud",
    year: "2024",
    credentialUrl: "https://www.dicoding.com/certificates/MRZME49NKPYQ",
  },
];

export const contact = {
  email: "alfi.2003.co@gmail.com",
  linkedin: "https://www.linkedin.com/in/fachrudin-nur-alfiansyah/",
  whatsapp: "https://wa.me/6285155148894",
};
