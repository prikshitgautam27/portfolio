// Everything the site says about Prikshit lives here. Edit this file to update the site.

export const LINKS = {
  email: "pgautamlinkedin@gmail.com",
  phone: "+91 98770 35742",
  github: "https://github.com/prikshitgautam27",
  linkedin: "https://www.linkedin.com/in/prikshitgautam0055/",
  medium: "https://medium.com/@prikshitgautam27",
  stanford: "https://pai.stanford.edu/pai1/portfolio/DyHC3SlGfGgGBvoyFLELs2ZQIxc2",
};

export const BRIEF = [
  ["Role", "Machine learning and software engineer"],
  ["Studying", "B.E. Electronics and Computer Engineering, Thapar Institute, CGPA 8.56"],
  ["Graduating", "May 2027"],
  ["Based in", "Patiala, Punjab, India"],
  ["Open to", "Internships, full-time roles and research"],
  ["Strongest in", "Time series, retrieval (RAG), model deployment, Python and C++"],
  ["Proof", "Hybrid LSTM on 40,000+ real 5G packet traces, 94.68% tracking accuracy, model memory cut from 450 MB to 80 MB"],
];

// What a recruiter might be hiring for. Each project lists the roles it is evidence for.
export const ROLES = [
  { id: "ml", label: "Machine learning" },
  { id: "genai", label: "GenAI and LLMs" },
  { id: "cv", label: "Computer vision" },
  { id: "backend", label: "Backend and cloud" },
];

export const PROJECTS = [
  {
    id: "5g",
    name: "5G latency predictor",
    line: "Forecasts packet delay on a real 5G network.",
    when: "Aug 2024 to May 2025",
    roles: ["ml", "backend"],
    media: { type: "image", src: "/media/5g-delay.webp", w: 1120, h: 506, alt: "Home page of the 5G delay prediction app" },
    facts: [["94.68%", "tracking accuracy (R² 0.91)"], ["450 to 80 MB", "model memory after ONNX conversion"], ["2.5 s", "to score 3,470 packets"]],
    body: [
      "Trained a hybrid LSTM on 40,000+ packet traces from the KTH Expeca testbed and traced a structural source of delay to RLC frame alignment.",
      "A custom sequential loop cut multi-step prediction variance by 45% against autoregressive baselines. The work is co-authored in a journal submission.",
    ],
    stack: ["PyTorch", "Keras", "ONNX Runtime", "Flask", "Python"],
    links: [["Open the live app", "https://forecasting-5g.vercel.app/"], ["Code on GitHub", "https://github.com/gourav-prateek-sharma/5G-delay-Timeseries-Precapstone"]],
  },
  {
    id: "support",
    name: "Support agent",
    line: "Reads a customer tweet, decides who should handle it and drafts the reply.",
    roles: ["genai", "ml"],
    media: { type: "bars", title: "Intent accuracy on 200 hand-reviewed tweets", rows: [["Always guess the most common intent", 22], ["Keyword rules", 66], ["Full pipeline", 72.5]] },
    facts: [["26,000", "past replies used for retrieval"], ["200", "hand-reviewed test examples"], ["17", "design decisions logged"]],
    body: [
      "Classifies intent, retrieves similar replies from Apple Support's public Twitter history, routes the tweet, then drafts an answer limited by that routing decision.",
      "Routing uses plain rules instead of a language model, so every escalation can be audited. The report explains where the headline numbers are fragile.",
    ],
    stack: ["Python", "ChromaDB", "Groq", "RAG", "LLM evaluation"],
    links: [["Code and report on GitHub", "https://github.com/prikshitgautam27/hiv-er01-apple-support-agent"]],
  },
  {
    id: "mediquery",
    name: "MediQuery",
    line: "Answers health questions from a 759-page medical encyclopedia.",
    when: "Jan to Feb 2025",
    roles: ["genai", "ml"],
    media: { type: "image", src: "/media/healthcare.webp", w: 1120, h: 505, alt: "MediQuery chatbot answering a question about dizziness" },
    facts: [["7,470", "indexed passages"], ["40 ms", "vector search on a CPU"], ["Under 1.2 s", "to a grounded answer"]],
    body: [
      "Parses the book with PyMuPDF, embeds it with all-MiniLM-L6-v2 and searches it with FAISS.",
      "Retrieved passages are streamed to Llama 3.1 8B on Groq. Selected for an accelerator programme co-sponsored by Microsoft and SAP through Edunet Foundation.",
    ],
    stack: ["Python", "LangChain", "FAISS", "RAG", "Groq", "Streamlit"],
    links: [["Code on GitHub", "https://github.com/prikshitgautam27/AI_powered_healthcare"]],
  },
  {
    id: "road",
    name: "Road intelligence",
    line: "Spots cattle on the road and holds the traffic light.",
    when: "Jun to Jul 2025",
    roles: ["cv", "ml"],
    media: { type: "video", src: "/media/traffic-demo.mp4", poster: "/media/traffic-poster.webp", w: 1120, h: 630, alt: "Traffic analysis overlay on a Mumbai road" },
    facts: [["80%", "less compute by sampling every 5th frame"], ["20 s", "presence before an alert"], ["60 s", "extra green phase"]],
    body: [
      "Narrowed YOLOv8 from 80 classes to the two large animals that block roads, and logged each detection to CSV.",
      "Detections drive a SUMO traffic simulation through TraCI. Reviewed by a panel of 10+ faculty members.",
    ],
    stack: ["YOLOv8", "OpenCV", "SUMO", "Python"],
    links: [["Code on GitHub", "https://github.com/prathamhanda/AI-RoadIntelligence"]],
  },
  {
    id: "limiter",
    name: "Rate limiter in C++",
    line: "Three algorithms written from scratch. Try to overload them.",
    roles: ["backend"],
    media: { type: "limiter" },
    facts: [["3", "algorithms, about 130 lines"], ["O(1)", "memory per client for the sliding window"], ["Thread-safe", "with no lock held during I/O"]],
    body: [
      "Token bucket, fixed window and sliding window counter, served over HTTP with a dashboard and packaged with Docker.",
      "State is kept per client address in memory. The README covers what would change in production, such as sharing counts through Redis.",
    ],
    stack: ["C++", "Docker", "HTTP"],
    links: [["Code on GitHub", "https://github.com/prikshitgautam27/rate-limiter-cpp"]],
  },
  {
    id: "adobe",
    name: "Document engine",
    line: "Finds the parts of a pile of PDFs that matter to one reader.",
    roles: ["genai", "ml"],
    media: { type: "steps", steps: [["Parse", "Font size and position reveal the headings, with no rules per document type."], ["Rank", "A transformer compares each section with the reader's role and task."], ["Filter", "Hard limits such as “vegetarian only” remove anything that breaks them."]] },
    facts: [["4,029", "of 115,000 teams in the Adobe hackathon"], ["20 to 30 s", "for 5 to 10 PDFs"], ["CPU only", "and fully offline in Docker"]],
    body: ["Built for round 1B of Adobe India's “Connecting the Dots” hackathon, where the limits were 60 seconds, 1 GB and no network access."],
    stack: ["Python", "PyTorch", "PyMuPDF", "Sentence Transformers", "Docker"],
    links: [["Code on GitHub", "https://github.com/prikshitgautam27/Round1B"]],
  },
  {
    id: "vision",
    name: "VisionCARE",
    line: "Screens eye photographs for cataract and writes the clinic report.",
    roles: ["cv", "ml"],
    media: { type: "video", src: "/media/visioncare-demo.mp4", poster: "/media/vision-poster.webp", w: 1120, h: 480, alt: "VisionCARE patient form and reports dashboard" },
    facts: [["2 + 1", "two CNNs and a model that combines them"], ["ODIR-5K", "public eye disease dataset"], ["1 upload", "to a downloadable report"]],
    body: ["Built the models and the interface for a team project. Images are cleaned, scored by the ensemble and turned into a report that also appears on a shared dashboard."],
    stack: ["Keras", "Python", "Streamlit", "CNN"],
    links: [["Code on GitHub", "https://github.com/prikshitgautam27/Vision_CARE_AI"]],
  },
  {
    id: "cloud",
    name: "Cloud file manager",
    line: "Uploads to one S3 bucket and copies itself to another.",
    roles: ["backend"],
    media: { type: "video", src: "/media/aws-demo.mp4", poster: "/media/aws-poster.webp", w: 1120, h: 508, alt: "Cloud file manager upload and download page" },
    facts: [["S3", "versioning and automatic replication"], ["EC2", "hosting for the Flask app"], ["IAM", "role-based permissions"]],
    body: ["A Flask app for uploading, downloading and restoring files. The demo uploads a paper and shows it arriving in the backup bucket."],
    stack: ["AWS", "Flask", "Python"],
    links: [["Code on GitHub", "https://github.com/prikshitgautam27/AWS_S3_E2"]],
  },
];

const app = (slug) => `${LINKS.stanford}/${slug}`;
export const STANFORD_APPS = [
  ["The AI doctor", "Checks whether an AI is right as often as it says it is, using 1,021 medical exam questions.", app("ai-doctor")],
  ["Rewrite GPT-2", "Finds where GPT-2 keeps one fact among 124 million parameters, then trains a copy to believe another.", app("rewrite-gpt2")],
  ["Planet hunters", "Turns dips in starlight seen by the Kepler telescope into the chance that each one is a planet.", app("planet-hunters")],
  ["The Hidden Chamber", "Counts random arrivals with a Poisson model to look for a hidden space.", app("hidden-chamber")],
  ["Small Art Model", "Paints new night-time streets by sampling each building and window.", app("small-art-model")],
  ["Inference Time Calculator", "Works out how many copies of a model to run until one fixes the bug.", app("inference-time")],
  ["Word Detective", "Finds the words that give away AI-written text.", app("ai-text")],
];

// From the Word Detective app: share of 1,000 AI and 1,000 human answers containing each word.
export const WORDS = [
  ["like", 0.66, 0.17], ["it's", 0.46, 0.2], ["imagine", 0.39, 0.02], ["super", 0.3, 0.01], ["big", 0.24, 0.03],
  ["make", 0.23, 0.09], ["even", 0.21, 0.07], ["tiny", 0.2, 0.01], ["get", 0.2, 0.13], ["making", 0.16, 0.03],
];

export const EXPERIENCE = [
  {
    when: "Oct to Nov 2026", title: "Student developer, Probability for AI", where: "Stanford University course, remote",
    points: ["Built seven interactive apps on probability and generative AI in a course taught by Chris Piech and Mehran Sahami.", "Worked through modelling and coding exercises in a weekly live section with students from around the world."],
    link: ["See the verified portfolio", LINKS.stanford],
  },
  {
    when: "Jun to Jul 2025", title: "Summer project intern", where: "Experiential Learning Centre, Thapar Institute",
    points: ["Led development of an animal-hazard detector for roads using YOLOv8, OpenCV and SUMO.", "Coordinated integration across the traffic components and presented to a panel of 10+ faculty reviewers."],
    link: ["See the credential", "https://drive.google.com/file/d/1JkjuXKov3ZctLbzAqPhJj5_vqDpC7ajS/view"],
  },
  {
    when: "Jan to Feb 2025", title: "LLM intern", where: "Edunet Foundation",
    points: ["Built MediQuery, a healthcare question-answering system with 40 ms retrieval and answers in under 1.2 seconds.", "Selected for an accelerator programme co-sponsored by Microsoft and SAP."],
  },
  {
    when: "Aug 2024 to May 2025", title: "Undergraduate research assistant", where: "Thapar Institute, Patiala",
    points: ["Forecast 5G latency from 40,000+ real packet traces and co-authored a journal submission.", "Cut model memory by 82% and deployed it behind a Flask API."],
    link: ["Open the live app", "https://forecasting-5g.vercel.app/"],
  },
];

export const SKILLS = [
  ["Languages", ["Python", "C++", "JavaScript", "SQL"]],
  ["Models", ["PyTorch", "Keras", "ONNX Runtime", "YOLOv8", "CNN", "Sentence Transformers", "OpenCV"]],
  ["Language models", ["RAG", "LangChain", "FAISS", "ChromaDB", "Groq", "LLM evaluation"]],
  ["Shipping", ["Flask", "Docker", "AWS", "Streamlit", "React", "Node.js", "Vercel", "GitHub CI/CD"]],
  ["Data", ["MySQL", "DynamoDB", "Pandas", "NumPy", "Matplotlib"]],
];

export const RECOGNITION = [
  ["Top 2% of 165,000+", "National semi-finalist, Flipkart GRiD 8.0", "https://drive.google.com/file/d/1r0SPl2ykz7LZRrdY04GV6v570TtsO64l/view"],
  ["4,029th of 115,000", "Adobe hackathon, by team", null],
  ["6 trophies, 24 badges", "Microsoft Learn, including Azure AI Fundamentals", "https://learn.microsoft.com/en-us/users/prikshitgautam-5431/"],
  ["500+ problems", "Data structures and algorithms on LeetCode, NeetCode and GeeksforGeeks", "https://leetcode.com/u/prikshit0033/"],
  ["Certified", "Complete Data Science and Machine Learning, Udemy", "https://www.udemy.com/certificate/UC-0134ad02-fa60-4f23-b6bf-c5a6299decb8/"],
];
