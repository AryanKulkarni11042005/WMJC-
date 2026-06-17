// ── WMJC Site Data ────────────────────────────────────────────────────────

export const collegeInfo = {
  name: "Wamanrao Muranjan Junior College",
  shortName: "WMJC",
  tagline: "Empowering Future Leaders Through Excellence in Education",
  subTagline: "A premier institution dedicated to academic excellence, innovation, and holistic student development.",
  established: 2008,
  address: "Neelam Nagar, Mulund (E.), Mumbai - 400 081",
  phone: "+91-22-XXXX-XXXX",
  email: "info@wmjc.in",
  website: "https://wmjc.in",
  affiliatedTo: "MSBSHSE, Vashi & MSBTE, Bandra",
  management: "Raosaheb Balaram Dnyandeo Thakur Vidyamandir, Mulund [Reg. No.E-1403(B)]",
  managementFounded: "29th March 1957",
  campus: "SHARADA NILAYAM COMPLEX – 50,000 sq. ft. land with 25,000 sq. ft. playground",
  location: "Mulund (E.), northeastern suburb of Mumbai",
};

export const navItems = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Welcome to WMJC", href: "/about#welcome" },
      { label: "Background & History", href: "/about#background" },
      { label: "Academic Calendar", href: "/about#calendar" },
      { label: "Management Committee", href: "/about#management" },
      { label: "Vice Principal's Desk", href: "/about#principal" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Basic Courses", href: "/academics#basic" },
      { label: "New Courses", href: "/academics#new" },
      { label: "Examinations", href: "/academics#exams" },
      { label: "Results", href: "/academics#results" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "Guidelines", href: "/admissions#guidelines" },
      { label: "Eligibility", href: "/admissions#eligibility" },
      { label: "Process", href: "/admissions#process" },
    ],
  },
  {
    label: "Facilities",
    href: "/facilities",
    children: [
      { label: "Laboratory", href: "/facilities#laboratory" },
      { label: "Library", href: "/facilities#library" },
      { label: "Gymkhana", href: "/facilities#gymkhana" },
      { label: "Gymnasium", href: "/facilities#gymnasium" },
      { label: "Play Ground", href: "/facilities#playground" },
      { label: "Canteen", href: "/facilities#canteen" },
    ],
  },
  {
    label: "Activities",
    href: "/activities",
    children: [
      { label: "Academic Activities", href: "/activities#academic" },
      { label: "Extra Curricular", href: "/activities#extracurricular" },
    ],
  },
  {
    label: "Faculty",
    href: "/faculty",
    children: [
      { label: "Our Faculty", href: "/faculty#team" },
      { label: "Parent Teacher Association", href: "/faculty#pta" },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
    children: [
      { label: "Photo Gallery 1", href: "http://photogallery.wmjc.in/", external: true },
      { label: "Photo Gallery 2", href: "https://photos.wmjc.in/", external: true },
    ],
  },
  { label: "Contact", href: "/contact" },
  { label: "Recruitment", href: "/recruitment" },
  { label: "RTI", href: "http://rti.gov.in/", external: true },
];

export const programs = [
  {
    id: "science",
    name: "Science",
    stream: "HSC",
    subjects: ["Physics", "Chemistry", "Biology / Mathematics"],
    board: "MSBSHSE",
    icon: "Atom",
    color: "#1d4ed8",
    description: "A rigorous science program preparing students for engineering, medicine, and research careers.",
    seats: 120,
  },
  {
    id: "commerce",
    name: "Commerce",
    stream: "HSC",
    subjects: ["Accounts", "Economics", "Business Studies", "Mathematics"],
    board: "MSBSHSE",
    icon: "TrendingUp",
    color: "#0d9488",
    description: "Comprehensive commerce curriculum developing future business leaders and financial professionals.",
    seats: 120,
  },
  {
    id: "computer-science",
    name: "Computer Science",
    stream: "Bifocal",
    subjects: ["Computer Science Theory", "Practical", "Mathematics", "Physics"],
    board: "MSBTE",
    icon: "Monitor",
    color: "#7c3aed",
    description: "Industry-aligned computer science program with hands-on coding and software development.",
    seats: 60,
  },
  {
    id: "information-technology",
    name: "Information Technology",
    stream: "Bifocal",
    subjects: ["IT Theory", "Practical", "Mathematics", "Physics"],
    board: "MSBTE",
    icon: "Database",
    color: "#0891b2",
    description: "Practical IT education bridging academics with real-world technology applications.",
    seats: 60,
  },
  {
    id: "electronics",
    name: "Electronics",
    stream: "Bifocal",
    subjects: ["Electronics Theory", "Practical", "Mathematics", "Physics"],
    board: "MSBTE",
    icon: "Cpu",
    color: "#ea580c",
    description: "Electronics and circuit design program with extensive laboratory infrastructure.",
    seats: 60,
  },
];

export const stats = [
  { label: "Years of Excellence", value: 16, suffix: "+", icon: "Award" },
  { label: "Students Enrolled", value: 800, suffix: "+", icon: "Users" },
  { label: "Expert Faculty", value: 40, suffix: "+", icon: "GraduationCap" },
  { label: "Programs Offered", value: 5, suffix: "", icon: "BookOpen" },
  { label: "Campus Area (sq.ft.)", value: 75000, suffix: "+", icon: "Building" },
];

export const whyWMJC = [
  {
    icon: "GraduationCap",
    title: "Academic Excellence",
    desc: "Consistently strong board results with dedicated faculty committed to quality education and student success.",
  },
  {
    icon: "FlaskConical",
    title: "Modern Infrastructure",
    desc: "State-of-the-art laboratories, well-stocked library, and sports facilities across 75,000 sq.ft. campus.",
  },
  {
    icon: "Users",
    title: "Holistic Development",
    desc: "Beyond academics — sports, cultural events, NCC, and extra-curricular activities shape well-rounded personalities.",
  },
  {
    icon: "Shield",
    title: "Trusted Institution",
    desc: "Backed by Raosaheb Balaram Dnyandeo Thakur Vidyamandir, serving Mulund since 1957 with integrity.",
  },
  {
    icon: "Lightbulb",
    title: "Industry-Ready",
    desc: "Bifocal programs recognized by MSBTE offer vocational skills alongside academic qualifications.",
  },
  {
    icon: "Heart",
    title: "Inclusive Environment",
    desc: "Welcoming students from all socio-economic backgrounds in an atmosphere of learning and encouragement.",
  },
];

export const notices = [
  {
    id: 1,
    title: "Admission Notice 2024-25: HSC Science & Commerce",
    date: "2024-06-01",
    category: "Admissions",
    urgent: true,
    excerpt: "Applications open for HSC Science and Commerce streams for the academic year 2024-25. Online forms available.",
  },
  {
    id: 2,
    title: "Bifocal Department Admissions – CS, IT, Electronics",
    date: "2024-06-05",
    category: "Admissions",
    urgent: true,
    excerpt: "Admissions open for MSBTE-recognized bifocal courses in Computer Science, Information Technology, and Electronics.",
  },
  {
    id: 3,
    title: "HSC Board Examination Timetable – March 2025",
    date: "2024-05-20",
    category: "Examinations",
    urgent: false,
    excerpt: "MSBSHSE has released the official examination schedule for HSC March 2025. Students to collect hall tickets from the office.",
  },
  {
    id: 4,
    title: "Annual Sports Day – Registration Open",
    date: "2024-05-15",
    category: "Events",
    urgent: false,
    excerpt: "Annual Sports Day to be held on campus. Students to register with the Physical Education department.",
  },
  {
    id: 5,
    title: "Parent-Teacher Meeting – Science Division",
    date: "2024-05-10",
    category: "General",
    urgent: false,
    excerpt: "A Parent-Teacher Meeting is scheduled for Science division students and parents. Attendance is mandatory.",
  },
  {
    id: 6,
    title: "Scholarship Applications – EBC & OBC Students",
    date: "2024-04-28",
    category: "Scholarships",
    urgent: false,
    excerpt: "Students eligible for EBC and OBC government scholarships may submit applications at the college office.",
  },
];

export const events = [
  {
    id: 1,
    title: "Freshers' Welcome Ceremony",
    date: "2024-07-20",
    time: "10:00 AM",
    venue: "WMJC Main Hall",
    description: "A warm welcome ceremony for the new batch of HSC students joining the WMJC family.",
    category: "Cultural",
  },
  {
    id: 2,
    title: "Science Exhibition 2024",
    date: "2024-08-15",
    time: "9:00 AM",
    venue: "Science Laboratory Block",
    description: "Annual science exhibition showcasing student projects in Physics, Chemistry, Biology, and Computer Science.",
    category: "Academic",
  },
  {
    id: 3,
    title: "Annual Sports Day",
    date: "2024-09-05",
    time: "8:00 AM",
    venue: "WMJC Play Ground",
    description: "Inter-division sports competitions including athletics, team sports, and individual events.",
    category: "Sports",
  },
  {
    id: 4,
    title: "Cultural Festival – Tarangini",
    date: "2024-10-12",
    time: "2:00 PM",
    venue: "College Auditorium",
    description: "Annual cultural festival featuring dance, music, drama, and literary competitions.",
    category: "Cultural",
  },
];

export const galleryImages = [
  { id: 1, src: "/images/campus1.jpg", alt: "WMJC Main Building", category: "Campus" },
  { id: 2, src: "/images/campus2.jpg", alt: "Sharada Nilayam Complex", category: "Campus" },
  { id: 3, src: "/images/activities1.jpg", alt: "Student Art Activities", category: "Activities" },
  { id: 4, src: "/images/activities2.jpg", alt: "Cultural Programme", category: "Activities" },
];

export const quickActions = [
  { label: "Admissions", icon: "ClipboardList", href: "/admissions", color: "#7F1D1D" },
  { label: "Results", icon: "Trophy", href: "/academics#results", color: "#0F172A" },
  { label: "Notices", icon: "Bell", href: "/#notices", color: "#D4AF37" },
  { label: "Downloads", icon: "Download", href: "/downloads", color: "#1d4ed8" },
  { label: "Events", icon: "Calendar", href: "/events", color: "#0d9488" },
  { label: "Contact", icon: "Phone", href: "/contact", color: "#7c3aed" },
];

export const facilityList = [
  {
    title: "Scientific Laboratories",
    icon: "FlaskConical",
    desc: "Well-equipped Physics, Chemistry, Biology, and Computer labs with modern instruments and safety standards.",
  },
  {
    title: "Library",
    icon: "BookOpen",
    desc: "Extensive collection of textbooks, reference materials, journals, and digital resources for students and faculty.",
  },
  {
    title: "Gymkhana",
    icon: "Users",
    desc: "Student sports body organizing inter-college events, cultural programs, and student welfare activities.",
  },
  {
    title: "Gymnasium",
    icon: "Dumbbell",
    desc: "Modern fitness facility supporting the physical well-being and health of all students and staff.",
  },
  {
    title: "Play Ground",
    icon: "Gamepad2",
    desc: "25,000 sq.ft. dedicated playground for cricket, football, athletics, and outdoor recreational activities.",
  },
  {
    title: "Canteen",
    icon: "UtensilsCrossed",
    desc: "Hygienic and affordable canteen providing nutritious meals and snacks to students and faculty.",
  },
];

export const admissionProcess = [
  {
    step: 1,
    title: "Check Eligibility",
    desc: "SSC pass with minimum 35% marks. Bifocal programs may require specific subject combinations.",
    icon: "CheckCircle",
  },
  {
    step: 2,
    title: "Fill Application Form",
    desc: "Obtain and fill the admission form from the college office or download from the website.",
    icon: "FileText",
  },
  {
    step: 3,
    title: "Submit Documents",
    desc: "Submit SSC Marksheet, Leaving Certificate, Caste Certificate (if applicable), and passport photos.",
    icon: "Upload",
  },
  {
    step: 4,
    title: "Merit List & Confirmation",
    desc: "Merit list published on the notice board. Selected students confirm admission by paying fees.",
    icon: "Star",
  },
];
