// All site content lives here. Edit this file to update the website.
// Images: put files in /assets and set `image: "assets/your-file.jpg"`.
// Leave `image: null` to show a placeholder.

window.SITE = {
  name: "Yaw Adu-Asare Obeng",
  short: "Yaw Obeng",
  role: "Computer Science student, TU Hamburg",
  intro:
    "I build software close to the hardware and close to the user: flash file system benchmarks on simulated NAND flash, AI features for production web apps, and IMU and GPS software for a self-driving Formula Student car.",
  location: "Hamburg, Germany",
  email: "yaw17beng@outlook.com",
  links: {
    github: "https://github.com/2002-Yaw",
    linkedin: "https://www.linkedin.com/in/yaw-adu-asare-obeng-2544392a7/",
  },
  photo: null, // e.g. "assets/me.jpg"
  focus: ["Embedded systems", "Autonomous driving", "AI products"],
  languages: "English (native), German (fluent), Spanish (A2)",
  updated: "December 2026",
};

// "Currently working on" on the home page. Add new projects at the top.
// `link` can point to a project or job page ("#/projects/thesis"), a URL, or be left out.
window.NOW = [
  {
    title: "Bachelor thesis",
    note: "Simulating NAND flash to benchmark the UFFS file system against real hardware.",
    link: "#/projects/thesis",
  },
];

window.EXPERIENCE = [
  {
    id: "justaddsugar",
    title: "AI Product Engineer",
    org: "Justaddsugar GmbH",
    type: "Working student",
    period: "Jan 2026 – now",
    place: "Hamburg",
    image: null,
    summary:
      "Full-stack work on the agency's own AI tools, from the database and AI calls to the screens the team uses.",
    body: [
      "Justaddsugar is a creative agency in Hamburg that builds its own AI tools for its teams and clients. I build several of them end to end: data model, backend, AI integration and the interface people work in.",
    ],
    did: [
      "Built an AI research and briefing tool in Next.js: API routes turn a client brief, as text or PDF, into structured rebriefs and research questions with the Gemini API, and the team edits them and exports PDF or Word documents.",
      "Added an MCP server with OAuth sign-in to that tool, so Claude and the agency's other apps can search its knowledge library and pull research results as tools.",
      "Connected the tool to Google Drive, Gmail, Slack and Notion, and ran a security pass against the OWASP and LLM Top 10, including encryption for stored access tokens.",
      "Built a self-service portal for UGC creators on Next.js and Supabase: sign-up and login, video and contract uploads, automatic Google Drive folders and sync to Notion.",
      "Work on a client feedback platform with its own MCP server, so survey links, reminders and result exports can be run from Claude, plus an admin dashboard with analytics and PNG and PowerPoint export.",
      "Use Google Cloud to host services and to connect the language models the tools run on.",
    ],
    stack: ["TypeScript", "Next.js", "Supabase", "Gemini API", "MCP", "OAuth", "Google Cloud", "Vercel"],
  },
  {
    id: "egnition",
    title: "Software Engineer, Driverless",
    org: "E-gnition Hamburg",
    type: "Formula Student team",
    period: "Oct 2025 – Sep 2026",
    place: "TU Hamburg",
    current: false,
    image: "assets/egnition-fsg2026.webp",
    imageAlt: "The E-gnition Hamburg team on stage at Formula Student Germany 2026, in front of the screen showing 1st place DC Overall, Car 78, Hamburg TU",
    caption: "The team on stage after winning the Driverless Cup at FSG 2026. Photo from E-gnition's LinkedIn post.",
    summary:
      "IMU driver, GPS integration and CI for a self-driving Formula Student race car. Our driverless team won the Driverless Cup at Formula Student Germany 2026.",
    body: [
      "E-gnition is TU Hamburg's Formula Student team, about 70 engineering students; its driverless department of 11 builds the system that races the car with nobody in the cockpit.",
      "The car uses an Xsens sensor unit that measures how the car accelerates and turns, and can also report its GPS position. I refactored the C++ ROS 2 node that reads this sensor to fit the team's code base: settings moved into the shared config file, the node follows the team's ROS 2 conventions, and it keeps trying to connect until the sensor is ready. I then extended the node for GPS, so it also reads the position data from the sensor, checks the signal quality, converts it to standard units and publishes it as a standard ROS GPS message. Outside the driver, I added an automatic code-formatting check to the team's GitHub CI that runs on every pull request.",
    ],
    outcome:
      "Our driverless team won the Driverless Cup at Formula Student Germany 2026 in Hockenheim.",
    links: [
      { label: "FSG 2026 results", url: "https://www.formulastudent.de/pr/news/details/article/fsg-2026" },
      { label: "E-gnition's post on LinkedIn", url: "https://lnkd.in/p/exHhKPsq" },
    ],
    stack: ["C++", "ROS 2", "Xsens IMU", "GNSS", "GitHub Actions", "Docker", "Linux"],
  },
];

window.PROJECTS = [
  {
    id: "thesis",
    title: "Simulated NAND flash for file system benchmarks",
    kind: "Bachelor thesis",
    year: "2026",
    place: "TU Hamburg",
    image: null,
    summary:
      "Connecting a NAND flash simulator to the UFFS file system, so every flash read, write and erase can be counted and timed, and comparing the results with real hardware.",
    body: [
      "Embedded devices often store data on raw NAND flash, which has to be erased in blocks before it can be written again and wears out over time. A flash file system like UFFS handles this. To judge how well it does, you need to know how many flash operations a workload causes and how long they take.",
      "In my bachelor thesis I connect NANDFlashSim, a simulator that models NAND timing cycle by cycle, to a file system benchmark. File workloads run through UFFS down to the simulated flash, and every operation is counted and timed. I then compare these numbers with the same workloads on real NAND flash on an STM32 board.",
    ],
    did: [
      "Built a simulated NAND device in C++ that keeps the data in RAM and asks the simulator how long each operation takes.",
      "Connected UFFS to that device, so file writes run through the real file system code.",
      "Wrote a write benchmark that checks the data after a remount and reports operation counts and timing.",
      "Wrote an STM32 application that runs the same UFFS workloads on real NAND flash, and ran write and read experiments on both setups.",
    ],
    stack: ["C++", "C", "UFFS", "NAND flash", "STM32", "CMake"],
    links: [],
  },
  {
    id: "emnist",
    title: "Handwriting recognition on EMNIST",
    kind: "Machine learning project",
    year: "2025",
    place: "TU Hamburg",
    image: null,
    summary:
      "A neural network in Python that classifies handwritten letters and digits.",
    body: [
      "EMNIST extends the classic MNIST digits with handwritten letters, which makes it a harder classification problem with many similar-looking classes.",
    ],
    did: [
      "Designed and trained a neural network in Python to classify the EMNIST dataset.",
      "Analysed and preprocessed the image data to improve recognition accuracy.",
      "Wrote and ran tests to check the implementation was correct and reliable.",
      "Documented, visualised and presented the results in a scientific format.",
    ],
    stack: ["Python", "Machine learning", "Neural networks", "Testing"],
    links: [],
  },
  {
    id: "riot",
    title: "Motion apps on RIOT-OS",
    kind: "Embedded systems project",
    year: "2025",
    place: "TU Hamburg",
    image: null,
    summary:
      "Embedded apps in C that turn IMU readings into a tilt game and a digital spirit level on an LCD.",
    body: [
      "RIOT-OS is a small operating system for microcontrollers. The task was to build interactive applications on top of it using a real motion sensor and a display.",
    ],
    did: [
      "Developed interactive embedded applications in C on RIOT-OS.",
      "Read IMU sensor data and used it to drive LCD output.",
      "Built a motion-controlled game and a digital spirit level.",
    ],
    stack: ["C", "RIOT-OS", "IMU", "Microcontrollers"],
    links: [],
  },
];

// Skills: each one lists where it was used (project or experience ids).
window.SKILLS = [
  {
    group: "Languages",
    items: [
      { name: "C", used: ["thesis", "riot"] },
      { name: "C++", used: ["thesis", "egnition"] },
      { name: "Python", used: ["justaddsugar", "egnition", "emnist"] },
      { name: "TypeScript", used: ["justaddsugar"] },
      { name: "JavaScript", used: ["justaddsugar"] },
      { name: "SQL", used: [] },
      { name: "Julia", used: [] },
      { name: "Haskell", used: [] },
    ],
  },
  {
    group: "Systems & tools",
    items: [
      { name: "Linux", used: ["egnition"] },
      { name: "Git", used: ["egnition"] },
      { name: "Docker", used: ["egnition"] },
      { name: "ROS", used: ["egnition"] },
      { name: "CI/CD", used: ["egnition"] },
      { name: "CMake", used: ["thesis"] },
      { name: "RIOT-OS", used: ["riot"] },
    ],
  },
  {
    group: "Web & cloud",
    items: [
      { name: "Next.js / React", used: ["justaddsugar"] },
      { name: "Supabase", used: ["justaddsugar"] },
      { name: "MCP servers", used: ["justaddsugar"] },
      { name: "REST APIs", used: ["justaddsugar"] },
      { name: "Google Cloud", used: ["justaddsugar"] },
      { name: "HTML / CSS", used: [] },
    ],
  },
  {
    group: "Methods",
    items: [
      { name: "Machine learning", used: ["emnist"] },
      { name: "Testing & QA", used: ["emnist", "egnition"] },
    ],
  },
];

window.COURSES = [
  "Algorithms and Data Structures",
  "Databases",
  "Machine Learning",
  "Computer Networks and Internet Security",
  "Object-Oriented Programming",
];
