export type Topic = "AI" | "Software" | "HR" | "Design" | "Business";
export type Format = "Podcast" | "Article" | "Video" | "Interview";

export interface KeyMoment {
  time: number;
  label: string;
}

export interface QA {
  q: string;
  a: string;
}

export interface Episode {
  id: string;
  title: string;
  guest: string;
  company: string;
  role: string;
  topic: Topic;
  format: Format;
  duration: number;
  thumbnail: string;
  guestAvatar: string;
  description: string;
  aiSummary: string[];
  transcript: string;
  keyMoments: KeyMoment[];
  qa: QA[];
  relatedIds: string[];
  publishedAt: string;
  plays: number;
  youtubeUrl?: string;
  youtubeEmbedId?: string;
}

export const TOPICS: Topic[] = ["AI", "Software", "HR", "Design", "Business"];
export const FORMATS: Format[] = ["Podcast", "Article", "Video", "Interview"];

export const PARTNERS = [
  "Microsoft",
  "Deloitte",
  "Amazon",
  "Collins Aerospace",
  "Philips",
  "Mercedes",
];

export const episodes: Episode[] = [
  {
    id: "the-world-of-aerospace",
    title: "The World of Aerospace",
    guest: "Sumanvitha KannamReddy",
    company: "Collins Aerospace",
    role: "Software Engineer",
    topic: "Software",
    format: "Podcast",
    duration: 1845,
    thumbnail: "https://talkiepedia.forgealumnus.com/image/collinionsaeroscope.png",
    guestAvatar: "https://talkiepedia.forgealumnus.com/image/sumanvitha.jpeg",
    description:
      "An in-depth conversation with Sumanvitha about life at Collins Aerospace, the challenges of building avionics software, and how fresh graduates can break into the aerospace industry.",
    aiSummary: [
      "Aerospace software demands extreme reliability — every line of code undergoes rigorous certification (DO-178C) before it can fly.",
      "Breaking into aerospace as a fresher requires a strong foundation in embedded systems and a willingness to learn domain-specific safety standards.",
      "Collins Aerospace values cross-functional collaboration — engineers regularly work with hardware, systems, and certification teams.",
    ],
    transcript:
      "[00:00] Host: Welcome to Talkiepedia! Today we have Sumanvitha from Collins Aerospace.\n[00:15] Sumanvitha: Thanks for having me! I'm excited to share my journey.\n[01:30] Host: Tell us about what you do at Collins.\n[01:45] Sumanvitha: I work on avionics software — the systems that keep aircraft safe in the sky. Every piece of code we write goes through DO-178C certification.\n[05:00] Host: What skills should students focus on?\n[05:20] Sumanvitha: Embedded C/C++ is a must. But more importantly, learn how safety-critical systems work. The mindset is different from web development.\n[10:00] Host: What's the culture like at Collins?\n[10:15] Sumanvitha: Very collaborative. We work closely with hardware engineers, systems teams, and certification authorities. No one works in a silo.\n[20:00] Host: Any advice for aspiring aerospace engineers?\n[20:30] Sumanvitha: Start with embedded systems projects. Contribute to open-source flight controllers. And never stop being curious about how things fly.",
    keyMoments: [
      { time: 105, label: "What is DO-178C certification?" },
      { time: 320, label: "Essential skills for aerospace" },
      { time: 615, label: "Culture at Collins Aerospace" },
      { time: 1230, label: "Advice for aspiring engineers" },
    ],
    qa: [
      {
        q: "What programming languages are used in aerospace?",
        a: "Primarily embedded C and C++ for avionics software. At [01:45], Sumanvitha explains that every piece of code goes through DO-178C certification, which requires languages with deterministic behavior.",
      },
      {
        q: "How can a fresher break into aerospace?",
        a: "At [20:30], Sumanvitha recommends starting with embedded systems projects, contributing to open-source flight controllers, and building curiosity about flight systems. A strong foundation in embedded C/C++ is essential [05:20].",
      },
    ],
    relatedIds: ["dream-career-mnc", "campus-to-cloud"],
    publishedAt: "2025-11-15",
    plays: 1247,
    youtubeUrl: "https://www.youtube.com/@Talkiepedia",
    youtubeEmbedId: "M7lc1UVf-VE",
  },
  {
    id: "dream-career-mnc",
    title: "Dream Your Career Into a Big MNC",
    guest: "Bharat Chandra",
    company: "Microsoft",
    role: "Senior Software Engineer",
    topic: "Software",
    format: "Podcast",
    duration: 2130,
    thumbnail: "https://talkiepedia.forgealumnus.com/image/microsoft.png",
    guestAvatar: "https://talkiepedia.forgealumnus.com/image/bharat.jpeg",
    description:
      "Bharat Chandra shares his journey from a tier-2 college to Microsoft, revealing the preparation strategies, interview tips, and mindset shifts that helped him land his dream role.",
    aiSummary: [
      "Getting into a top MNC is less about your college brand and more about consistent DSA practice and strong fundamentals in OS, DBMS, and networking.",
      "Mock interviews and peer coding sessions were the game-changers in Bharat's preparation — they simulate real pressure and expose blind spots.",
      "At Microsoft, the growth culture encourages engineers to own projects end-to-end, from design to deployment, even in their first year.",
    ],
    transcript:
      "[00:00] Host: Welcome Bharat! You made it from a tier-2 college to Microsoft. How?\n[00:30] Bharat: It wasn't overnight. I spent 8 months grinding DSA on LeetCode, but the real secret was consistency — 2 problems a day, every single day.\n[03:00] Host: What about system design?\n[03:15] Bharat: I started learning system design in my third year. Books like 'Designing Data-Intensive Applications' were gold.\n[08:00] Host: Tell us about the interview process.\n[08:20] Bharat: Microsoft has 4-5 rounds. Technical, system design, behavioral. The behavioral round matters more than people think.\n[15:00] Host: What's working at Microsoft like?\n[15:30] Bharat: They really invest in your growth. I owned a feature end-to-end in my first 6 months. The trust they give new hires is incredible.\n[25:00] Host: Final advice?\n[25:15] Bharat: Don't let your college name define you. Build projects, contribute to open source, and never skip the behavioral prep.",
    keyMoments: [
      { time: 30, label: "The secret to consistent prep" },
      { time: 195, label: "System design resources" },
      { time: 500, label: "Microsoft interview rounds" },
      { time: 930, label: "First 6 months at Microsoft" },
      { time: 1515, label: "Advice for tier-2 students" },
    ],
    qa: [
      {
        q: "How should I prepare for Microsoft interviews?",
        a: "Bharat recommends consistent DSA practice — 2 problems daily [00:30]. For system design, start in third year with books like 'Designing Data-Intensive Applications' [03:15]. Don't skip behavioral prep [08:20].",
      },
      {
        q: "Does college tier matter for MNC hiring?",
        a: "At [25:15], Bharat emphasizes that college name doesn't define you. Build projects, contribute to open source, and focus on strong fundamentals. His own journey from a tier-2 college to Microsoft proves this.",
      },
    ],
    relatedIds: ["the-world-of-aerospace", "navigating-corporate-success"],
    publishedAt: "2025-10-20",
    plays: 2034,
    youtubeUrl: "https://www.youtube.com/@Talkiepedia",
    youtubeEmbedId: "LXb3EKWsInQ",
  },
  {
    id: "navigating-corporate-success",
    title: "Navigating Corporate Success",
    guest: "Dhananjay Dubey",
    company: "Forge Alumnus",
    role: "Co-Founder & CEO",
    topic: "Business",
    format: "Interview",
    duration: 1560,
    thumbnail: "https://talkiepedia.forgealumnus.com/image/trailer.png",
    guestAvatar: "/images/avatar-dhananjay.svg",
    description:
      "Dhananjay Dubey, co-founder of Forge Alumnus, shares insights on building a bridge between academia and industry, the startup journey, and what corporate success really means.",
    aiSummary: [
      "Corporate success isn't about climbing fast — it's about building deep expertise and genuine relationships that compound over time.",
      "Forge Alumnus was born from the gap Dhananjay saw between what colleges teach and what companies actually need from new hires.",
      "For early-career professionals, saying 'yes' to unglamorous projects builds the credibility that eventually opens doors to exciting ones.",
    ],
    transcript:
      "[00:00] Host: Dhananjay, you've built Forge Alumnus from scratch. What drove you?\n[00:20] Dhananjay: I saw a massive gap between academia and industry. Students graduate with degrees but not the skills companies need.\n[04:00] Host: What does corporate success mean to you?\n[04:15] Dhananjay: It's not about the title or the paycheck. It's about depth — becoming genuinely good at something and being known for it.\n[10:00] Host: Advice for people starting their careers?\n[10:20] Dhananjay: Say yes to the boring stuff. The unglamorous projects are where you build credibility. Once people trust you with the small things, the big opportunities follow.\n[18:00] Host: What's next for Forge Alumnus?\n[18:15] Dhananjay: We're scaling Talkiepedia, launching mentorship programs, and building deeper corporate partnerships. The mission stays the same — bridge the gap.",
    keyMoments: [
      { time: 20, label: "The academia-industry gap" },
      { time: 255, label: "Defining corporate success" },
      { time: 620, label: "Career advice for freshers" },
      { time: 1095, label: "Future of Forge Alumnus" },
    ],
    qa: [
      {
        q: "What is Forge Alumnus?",
        a: "At [00:20], Dhananjay explains that Forge Alumnus was created to bridge the gap between academia and industry — helping students gain the skills companies actually need, beyond just a degree.",
      },
      {
        q: "What advice do you have for new graduates?",
        a: "At [10:20], Dhananjay recommends saying yes to unglamorous projects. Building credibility on small things creates trust, which eventually opens doors to bigger opportunities.",
      },
    ],
    relatedIds: ["dream-career-mnc", "future-of-work-hr"],
    publishedAt: "2025-12-01",
    plays: 1589,
    youtubeUrl: "https://www.youtube.com/@Talkiepedia",
    youtubeEmbedId: "fJ9rUzIMcZQ",
  },
  {
    id: "campus-to-cloud",
    title: "From Campus to Cloud",
    guest: "Vishnu Das",
    company: "AWS",
    role: "Cloud Solutions Architect",
    topic: "AI",
    format: "Podcast",
    duration: 1980,
    thumbnail: "/images/episode-campus-cloud.png",
    guestAvatar: "/images/avatar-vishnu.svg",
    description:
      "Vishnu Das takes us through his transition from a campus placement to becoming a cloud architect at AWS, exploring AI/ML workloads on the cloud and the future of serverless computing.",
    aiSummary: [
      "Cloud computing is becoming the default — understanding AWS, Azure, or GCP is no longer optional for modern software engineers.",
      "AI/ML workloads on the cloud require a different mindset: think about data pipelines, GPU instance management, and cost optimization from day one.",
      "Certifications like AWS Solutions Architect are valuable door-openers, but hands-on project experience is what gets you through interviews.",
    ],
    transcript:
      "[00:00] Host: Vishnu, you went from campus to AWS. Walk us through that.\n[00:25] Vishnu: I got placed through campus recruitment, but I spent my free time building cloud projects on the AWS free tier. That hands-on experience set me apart.\n[05:00] Host: How is AI changing cloud architecture?\n[05:30] Vishnu: Massively. We're designing systems that auto-scale GPU instances for ML training, optimize inference costs, and handle petabytes of training data.\n[12:00] Host: Should students get certified?\n[12:15] Vishnu: Certifications open doors, but projects get you through them. Build something real — deploy a model, set up a CI/CD pipeline, automate with Lambda.\n[22:00] Host: What excites you about the future?\n[22:20] Vishnu: Serverless AI. Imagine deploying an ML model without managing any infrastructure. We're getting there fast.",
    keyMoments: [
      { time: 25, label: "Campus to AWS journey" },
      { time: 330, label: "AI impact on cloud architecture" },
      { time: 735, label: "Certifications vs projects" },
      { time: 1340, label: "Future of serverless AI" },
    ],
    qa: [
      {
        q: "How do I start with cloud computing?",
        a: "At [00:25], Vishnu recommends using the AWS free tier to build hands-on projects. Start with deploying simple apps, then progress to CI/CD pipelines and Lambda functions [12:15].",
      },
      {
        q: "Are cloud certifications worth it?",
        a: "Vishnu says certifications open doors but projects get you through them [12:15]. Build something real — deploy a model, set up pipelines, and automate with serverless tools.",
      },
    ],
    relatedIds: ["the-world-of-aerospace", "design-thinking-practice"],
    publishedAt: "2026-01-10",
    plays: 987,
    youtubeUrl: "https://www.youtube.com/@Talkiepedia",
    youtubeEmbedId: "3JZ_D3ELwOQ",
  },
  {
    id: "future-of-work-hr",
    title: "The Future of Work & HR",
    guest: "Harish Kotra",
    company: "Deloitte",
    role: "HR Technology Lead",
    topic: "HR",
    format: "Interview",
    duration: 1680,
    thumbnail: "/images/episode-future-hr.png",
    guestAvatar: "https://talkiepedia.forgealumnus.com/image/Harish.jpeg",
    description:
      "Harish Kotra from Deloitte explores how AI is transforming HR, the rise of people analytics, and what the future workplace looks like for Gen Z professionals.",
    aiSummary: [
      "AI in HR isn't about replacing recruiters — it's about augmenting their decisions with data-driven insights on candidate fit, retention risk, and team dynamics.",
      "People analytics is the fastest-growing HR discipline: companies that leverage workforce data outperform peers in retention and engagement.",
      "Gen Z expects radical transparency, flexible work models, and purpose-driven culture — companies that don't adapt will lose the talent war.",
    ],
    transcript:
      "[00:00] Host: Harish, how is AI changing HR?\n[00:20] Harish: AI isn't replacing recruiters — it's making them smarter. We use ML models to predict candidate success, identify flight risks, and optimize team composition.\n[06:00] Host: What is people analytics?\n[06:15] Harish: It's using data to make better people decisions. Which teams are at burnout risk? Which hiring sources produce the best performers? Data tells us.\n[13:00] Host: What does Gen Z want from employers?\n[13:20] Harish: Transparency, flexibility, and purpose. They'll leave a high-paying job if the culture feels inauthentic. Companies need to earn their loyalty every day.\n[20:00] Host: Where is HR headed in 5 years?\n[20:15] Harish: Hyper-personalized employee experiences. Think Netflix-style career recommendations, AI coaches, and real-time wellbeing monitoring.",
    keyMoments: [
      { time: 20, label: "AI augmenting recruiters" },
      { time: 375, label: "What is people analytics?" },
      { time: 800, label: "What Gen Z wants from employers" },
      { time: 1215, label: "Future of HR technology" },
    ],
    qa: [
      {
        q: "How is AI used in HR?",
        a: "At [00:20], Harish explains AI augments recruiters with ML models that predict candidate success, identify flight risks, and optimize team composition — not replace human judgment.",
      },
      {
        q: "What do Gen Z employees want?",
        a: "At [13:20], Harish says Gen Z prioritizes transparency, flexibility, and purpose over salary. They'll leave high-paying roles if the culture feels inauthentic.",
      },
    ],
    relatedIds: ["navigating-corporate-success", "design-thinking-practice"],
    publishedAt: "2026-02-05",
    plays: 1123,
    youtubeUrl: "https://www.youtube.com/@Talkiepedia",
    youtubeEmbedId: "dQw4w9WgXcQ",
  },
  {
    id: "design-thinking-practice",
    title: "Design Thinking in Practice",
    guest: "Kiran Kumar",
    company: "Philips",
    role: "UX Design Lead",
    topic: "Design",
    format: "Video",
    duration: 2280,
    thumbnail: "/images/episode-design-thinking.png",
    guestAvatar: "https://talkiepedia.forgealumnus.com/image/kiran.jpg",
    description:
      "Kiran Kumar from Philips shares how design thinking drives healthcare innovation, the process behind building patient-centered medical devices, and career paths in UX design.",
    aiSummary: [
      "Design thinking in healthcare is literally life-or-death — a confusing interface on a medical device can delay critical treatment.",
      "Philips uses a 5-stage design thinking process: Empathize → Define → Ideate → Prototype → Test, with real patients involved at every stage.",
      "UX design careers are evolving beyond screens — spatial design, voice interfaces, and AR/VR are the next frontiers for designers.",
    ],
    transcript:
      "[00:00] Host: Kiran, design thinking in healthcare sounds intense.\n[00:20] Kiran: It is. A confusing interface on a medical device isn't just bad UX — it can delay treatment and put lives at risk.\n[05:00] Host: Walk us through the process at Philips.\n[05:15] Kiran: We follow a rigorous 5-stage process. Empathize with patients and clinicians, define the real problem, ideate broadly, prototype quickly, and test with actual users.\n[12:00] Host: How do you test medical device UX?\n[12:20] Kiran: Simulation labs. We watch nurses use prototypes in simulated emergency scenarios. Every hesitation, every wrong tap gets logged and analyzed.\n[20:00] Host: Career advice for aspiring UX designers?\n[20:15] Kiran: Learn to talk to users, not just design for them. The best designers I know spend more time researching than pushing pixels.\n[28:00] Host: What's the future of UX?\n[28:20] Kiran: Beyond screens. Spatial computing, voice interfaces, AR overlays for surgeons. Designers who think in 3D will own the next decade.",
    keyMoments: [
      { time: 20, label: "Why healthcare UX is critical" },
      { time: 315, label: "Philips' 5-stage design process" },
      { time: 740, label: "Testing in simulation labs" },
      { time: 1215, label: "Career advice for UX designers" },
      { time: 1700, label: "Future: spatial & voice UX" },
    ],
    qa: [
      {
        q: "What is design thinking?",
        a: "At [05:15], Kiran describes Philips' 5-stage design thinking process: Empathize with users, Define the real problem, Ideate broadly, Prototype quickly, and Test with actual users — always involving real patients.",
      },
      {
        q: "How do I get into UX design?",
        a: "At [20:15], Kiran advises learning to talk to users, not just design for them. The best designers spend more time researching than pushing pixels. Think beyond screens — spatial computing and voice interfaces are the future [28:20].",
      },
    ],
    relatedIds: ["campus-to-cloud", "future-of-work-hr"],
    publishedAt: "2026-03-12",
    plays: 856,
    youtubeUrl: "https://www.youtube.com/@Talkiepedia",
    youtubeEmbedId: "L_LUpnjgPso",
  },
];

export function getEpisodeById(id: string): Episode | undefined {
  return episodes.find((ep) => ep.id === id);
}

export function searchEpisodes(query: string): Episode[] {
  const q = query.toLowerCase();
  return episodes.filter(
    (ep) =>
      ep.title.toLowerCase().includes(q) ||
      ep.guest.toLowerCase().includes(q) ||
      ep.company.toLowerCase().includes(q) ||
      ep.topic.toLowerCase().includes(q) ||
      ep.description.toLowerCase().includes(q)
  );
}

export function filterEpisodes(filters: {
  topics?: Topic[];
  formats?: Format[];
  durationRange?: "short" | "medium" | "long";
  company?: string;
  sort?: "newest" | "popular";
  query?: string;
}): Episode[] {
  let result = [...episodes];

  if (filters.query) {
    result = searchEpisodes(filters.query);
  }

  if (filters.topics && filters.topics.length > 0) {
    result = result.filter((ep) => filters.topics!.includes(ep.topic));
  }

  if (filters.formats && filters.formats.length > 0) {
    result = result.filter((ep) => filters.formats!.includes(ep.format));
  }

  if (filters.durationRange) {
    result = result.filter((ep) => {
      if (filters.durationRange === "short") return ep.duration < 900;
      if (filters.durationRange === "medium")
        return ep.duration >= 900 && ep.duration <= 1800;
      return ep.duration > 1800;
    });
  }

  if (filters.company) {
    result = result.filter((ep) =>
      ep.company.toLowerCase().includes(filters.company!.toLowerCase())
    );
  }

  if (filters.sort === "popular") {
    result.sort((a, b) => b.plays - a.plays);
  } else {
    result.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  return result;
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatTimeShort(seconds: number): string {
  const m = Math.floor(seconds / 60);
  return `${m} min`;
}
