/* =====================================================================
   SITE CONTENT — edit this one file to update your website.
   No HTML knowledge needed: change text, add items to lists, save,
   commit, and GitHub Pages republishes automatically in ~1 minute.
   ===================================================================== */

window.SITE_DATA = {
  profile: {
    name: "Dr. Md Suzauddola",
    nameAlt: "苏加",
    title: "Assistant Professor, CSE, UIU",
    // affiliation: "Department of Computer Science and Engineering, United International University (UIU)",
    location: "Dhaka, Bangladesh",
    photo: "assets/img/profile.png",
    // Words cycled by the typing animation in the header
    rotating: [
      "Computer Vision",
      "Deep Learning",
      "Tiny Object Detection",
      "Agricultural AI",
      "AI for Healthcare",
      "Efficient & Trustworthy AI",
      "Agentic AI"
    ],
    bio: [
      "I am an Assistant Professor in the Department of Computer Science and Engineering at United International University (UIU), Bangladesh. I received my Ph.D. (Doctor of Engineering) in Computer Science and Technology from the School of Informatics, Xiamen University, China, where my thesis focused on multi-crop pest recognition using scalable deep learning frameworks and attention mechanisms.",
      "My research lies at the intersection of computer vision, deep learning and image processing, with a particular focus on developing deep learning models for  tiny object detection, intelligent visual perception, and increasing efficiency that work in the real world. Much of my work applies these ideas to agriculture: detecting pests and crop diseases in complex field conditions. I am also interested in trustworthy and practical AI.",
      "Before my doctoral studies I spent several years in industry as a software engineer and systems analyst, building web and Android applications, and I have taught programming and computer vision courses in both Bangladesh and China."
    ],
    cvFile: "assets/Curriculum_Vitae.pdf", // upload your CV PDF with this name (optional)
    email: "suzauddola@cse.uiu.ac.bd"
  },

  // Shown as counters in the header. Update from Google Scholar occasionally.
  stats: [
    { label: "Citations", value: 593, suffix: "+" },
    { label: "h-index", value: 8 },
    { label: "Publications", value: 13 },
    { label: "Years in CS", value: 10, suffix: "+" }
  ],

  links: [
    { name: "Google Scholar", icon: "scholar", url: "https://scholar.google.com/citations?hl=en&user=-PtIS9sAAAAJ&view_op=list_works&sortby=pubdate" },
    { name: "ORCID", icon: "orcid", url: "https://orcid.org/0000-0002-5195-9460" },
    { name: "ResearchGate", icon: "researchgate", url: "https://www.researchgate.net/profile/Md-Suzauddola" },
    { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/md-suzauddola-84003ab2/" },
    { name: "GitHub", icon: "github", url: "https://github.com/suzauddola" },
    { name: "Email", icon: "mail", url: "mailto:suzauddola@cse.uiu.ac.bd" }
  ],

  // Newest first. Add a line here whenever something happens.
  news: [
    { date: "2026-01", text: "Preprint <em>STN-MobileNetV2: A Hybrid Lightweight Deep Learning Model for Maize Disease Classification</em> released on Research Square." },
    { date: "2025-05", text: "Paper on crop-specific and cross-crop pest identification published in <em>Expert Systems with Applications</em>." },
    { date: "2025", text: "Completed Ph.D. (Doctor of Engineering) at Xiamen University, China." },
    { date: "2025-01", text: "Paper on multimodal CNN–Transformer for Alzheimer's disease recognition published in <em>Expert Systems with Applications</em>." }
  ],

  research: [
    // { icon: "eye", title: "Tiny Object Detection", text: "Finding very small targets — such as insect pests — in cluttered, high-resolution scenes with scalable detectors." },
    { icon: "leaf", title: "Agricultural AI", text: "Pest and crop-disease recognition models designed for real field conditions and multiple crop types." },
    { icon: "eye", title: "AI for Healthcare", text: "Analysis of clinical and medical image data using advanced deep learning model." },
    { icon: "layers", title: "Attention & Efficient Models", text: "Attention mechanisms and lightweight architectures (MobileNet-style) that run on practical hardware." },
    { icon: "shield", title: "Trustworthy, Practical AI", text: "Reliable visual perception systems that generalise beyond the lab and can be deployed responsibly." }
  ],

  // type: "journal" | "conference" | "preprint" | "review"
  // me: how your name appears (it gets highlighted)
  publications: [
    { year: 2025, type: "journal", authors: "Suzauddola Md, Zhang Defu*, Zeb A, Chen J, Wei L, Rayhan AS", title: "Advanced deep learning model for crop-specific and cross-crop pest identification", venue: "Expert Systems with Applications, 274:126896", tags: ["Agricultural AI", "Pest detection"], firstAuthor: true },
    { year: 2026, type: "preprint", authors: "W Chen*, Fang Yang, Junde Chen, MD Suzauddola, Hanlin Chen, Shuyu Jiang", title: "STN-MobileNetV2: A Hybrid Lightweight Deep Learning Model for Maize Disease Classification", venue: "Research Square (Preprint, Version 1)", url: "https://doi.org/10.21203/rs.3.rs-8359170/v1", tags: ["Lightweight models", "Crop disease"] },
    { year: 2025, type: "conference", authors: "Chen W*, F Yang, J Chen, A Zeb, MD Suzauddola", title: "Recognition of Commodity Label Images Using Convolutional Ensemble Network", venue: "Journal of Physics: Conference Series 3158(1), 012002", tags: ["Image recognition"] },
    { year: 2025, type: "journal", authors: "Chen J, Wang Y*, Zeb A, Suzauddola Md, Wen Y", title: "Multimodal mixing convolutional neural network and transformer for Alzheimer's disease recognition", venue: "Expert Systems with Applications, 259:125321", tags: ["Medical imaging", "Transformers"] },
    { year: 2024, type: "journal", authors: "Chen J, Chen W*, Nanehkaran YA, Suzauddola Md", title: "MAM-IncNet: an end-to-end deep learning detector for Camellia pest recognition", venue: "Multimedia Tools and Applications, 83(11):31379–31394", tags: ["Pest detection"] },
    { year: 2024, type: "journal", authors: "Chen J, Yuan J, Chen W*, Zeb A, Suzauddola Md, Nanehkaran YA", title: "Research on Interpolation Method for Missing Electricity Consumption Data", venue: "Computers, Materials & Continua, 78(2)", tags: ["Data science"] },
    { year: 2023, type: "conference", authors: "Zhang D*, Y Qiu, Y Liu, T Li, Suzauddola Md", title: "Research and Implementation of Fine-Grained Bird Image Classification", venue: "International Conference on Neural Information Processing (ICONIP), pp. 241–255", tags: ["Fine-grained recognition"] },
    { year: 2023, type: "journal", authors: "Chen J, Wen Y, Nanehkaran YA, Suzauddola Md, Chen W, Zhang Defu*", title: "Machine learning techniques for stock price prediction and graphic signal recognition", venue: "Engineering Applications of Artificial Intelligence, 121:106038", tags: ["Machine learning"] },
    { year: 2021, type: "journal", authors: "Chen J, Zhang Defu*, Suzauddola Md, Nanehkaran YA, Sun Y", title: "Identification of plant disease images via a squeeze-and-excitation MobileNet model and twice transfer learning", venue: "IET Image Processing, 15(5):1115–1127", tags: ["Crop disease", "Transfer learning"] },
    { year: 2021, type: "journal", authors: "Chen J, Zhang Defu*, Suzauddola Md, Zeb A", title: "Identifying crop diseases using attention embedded MobileNet-V2 model", venue: "Applied Soft Computing, 113:107901", tags: ["Crop disease", "Attention"] },
    { year: 2021, type: "journal", authors: "Lei Z, Haq AU, Zeb A, Suzauddola Md, Zhang Defu*", title: "Is the suggested food your desired?: Multi-modal recipe recommendation with demand-based knowledge graph", venue: "Expert Systems with Applications, 186:115708", tags: ["Recommendation", "Knowledge graph"] },
    { year: 2026, type: "journal", authors: "Suzauddola Md, Adnan Zeb, Junde Chen, Defu Zhang*", title: "An efficient scaled deep learning model for detection of pests in complex agricultural environments", venue: "Applied Intelligence 56, 562 (2026). https://doi.org/10.1007/s10489-026-07559-6", tags: ["Tiny object detection"], firstAuthor: true },
    { year: 2026, type: "journal", authors: "Weirong Chen, JundeChen*, Fang Yang, Yaser A. Nanehkaran, MD Suzauddola", title: "Lightweight Deep Learning for Maize Disease Classification in Complex Field Environments", venue: " Journal of Crop Health 78, 218 (2026).", tags: ["Crop object detection"] },
    { year: 2026, type: "review", authors: "Suzauddola Md, Junde Chen, Defu Zhang*", title: "Attention-Centric Advanced Deep-learning Model for Aphid Detection", venue: "Computers and Electronics in Agriculture (under review)", tags: ["Tiny object detection", "Attention"], firstAuthor: true }
  ],
  myNames: ["Suzauddola Md", "MD Suzauddola", "Md Suzauddola"],

  // Timeline — newest first. kind: "work" | "edu" | "teach"
  experience: [
    { kind: "teach", period: "Present", role: "Assistant Professor", org: "Dept. of CSE, United International University", place: "Dhaka, Bangladesh", text: "Teaching and research in computer vision, deep learning and image processing." },
    { kind: "edu", period: "2020 – 2025", role: "Ph.D., Doctor of Engineering", org: "School of Informatics, Xiamen University", place: "Xiamen, China", text: "Thesis: Research on Multi-Crop Pest Recognition Using Scalable Deep Learning Frameworks and Attention Mechanisms. Supervisor: Prof. Zhang Defu." },
    { kind: "teach", period: "2023", role: "Teaching Assistant", org: "School of Informatics, Xiamen University", place: "Xiamen, China", text: "Curriculum development and teaching support for Computer Vision and C Programming." },
    { kind: "work", period: "2020", role: "Researcher (Computer Vision & NLP)", org: "Romantic (Xiamen) Information Technology Co. Ltd.", place: "Xiamen, China", text: "Implemented text, voice and image translation in an Android app." },
    { kind: "edu", period: "2018 – 2020", role: "M.Sc. in Computer Science and Technology", org: "Xiamen University", place: "Xiamen, China", text: "Thesis: Detection and Classification of Rice Diseases using Image Processing Techniques." },
    { kind: "work", period: "2018 – 2018", role: "System Engineer", org: "Summit Communication", place: "Dhaka, Bangladesh", text: "Built and monitored applications" },
    { kind: "work", period: "2017 – 2018", role: "System Analyst", org: "Transcom Ltd.", place: "Dhaka, Bangladesh", text: "Led in-house development of web and Android applications and resolved root-level technical issues." },
    { kind: "work", period: "2015 – 2017", role: "Software Engineer", org: "Codespecies Ltd.", place: "Dhaka, Bangladesh", text: "Built web applications in ASP.NET (C#), collaborating with a Canadian team." },
    { kind: "teach", period: "2013 – 2016", role: "Teaching Assistant & Instructor", org: "Dept. of CSE, United International University", place: "Dhaka, Bangladesh", text: "Curriculum support and teaching in C, C# and Java courses." },
    { kind: "edu", period: "2011 – 2015", role: "B.Sc. in Computer Science and Engineering", org: "United International University", place: "Dhaka, Bangladesh", text: "Thesis: Gender Factor Elimination Using Automatic Speech Recognition (Best Thesis, Fall 2015)" }
  ],

  awards: [
    { year: "2023 & 2024", title: "Research Scholarship for International Students", org: "Xiamen University" },
    { year: "2018 – 2025", title: "Chinese Government Scholarship (Master's & Ph.D.)", org: "China Scholarship Council" },
    { year: "2015", title: "Magna Cum Laude — 3rd Convocation", org: "United International University" },
    { year: "2015", title: "Best Thesis Presentation & Poster Award", org: "Dept. of CSE, United International University" },
    { year: "2011 – 2015", title: "Merit Scholarship (every semester)", org: "United International University" }
  ],

  skills: [
    { group: "Research", items: ["Computer Vision", "Deep Learning", "Machine Learning", "Image Processing", "Object Detection"] },
    { group: "Frameworks & Tools", items: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "MATLAB", "ArcGIS", "EndNote"] },
    { group: "Languages", items: ["Python", "C / C++", "Java", "C#", "R", "JavaScript"] },
    { group: "Development", items: ["ASP.NET (C#)", "Android", "Linux", "Windows"] }
  ],

  languages: [
    { name: "Bangla", level: "Native", pct: 100 },
    { name: "English", level: "Fluent", pct: 92 },
    { name: "Hindi & Urdu", level: "Fluent (spoken)", pct: 80 },
    { name: "Chinese", level: "Communicative", pct: 55 }
  ]
};
