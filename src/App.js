import React, { useState } from 'react';
import { ChevronDown, BookOpen, FileText, Play, Award, Users, Target, Download, Eye, Edit2 } from 'lucide-react';

export default function PlacementPortal() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [resumeFilter, setResumeFilter] = useState('all');
  const [resumeMode, setResumeMode] = useState('browse');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [resumeData, setResumeData] = useState({
    fullName: 'Your Name',
    email: 'your.email@gmail.com',
    phone: '+91 9876543210',
    location: 'City, State',
    summary: 'Motivated fresher with strong technical skills in Java, Python, and web development. Passionate about building scalable solutions and continuous learning.',
    skills: 'Java, Python, JavaScript, React, Node.js, MySQL, MongoDB, Git, Problem Solving, OOP, Data Structures',
    experience: 'Internship at XYZ Company (May-July 2023) - Developed a web application using React and Node.js that reduced processing time by 40%',
    education: 'B.E. Computer Science - University Name (2024) - CGPA: 8.5',
    projects: 'Project 1: Chat Application using Java and WebSockets - Handled 500+ concurrent users\nProject 2: E-commerce Website using MERN Stack - Implemented payment gateway and inventory system'
  });

  const quizzes = [
    {
      id: 1,
      title: "Quantitative Reasoning",
      difficulty: "Medium",
      questions: [
        { q: "What is 15% of 240?", options: ["32", "36", "40", "44"], correct: 1 },
        { q: "If x + 5 = 12, what is x?", options: ["5", "7", "8", "10"], correct: 1 },
        { q: "A train travels 60 km/h for 2 hours. Distance covered?", options: ["100 km", "120 km", "140 km", "160 km"], correct: 1 },
        { q: "What is the simple interest on Rs. 1000 at 5% per annum for 2 years?", options: ["Rs. 50", "Rs. 100", "Rs. 150", "Rs. 200"], correct: 1 },
        { q: "If a number is 40% of another number and the first number is 80, what is the second number?", options: ["150", "200", "250", "300"], correct: 1 }
      ]
    },
    {
      id: 2,
      title: "Logical Reasoning",
      difficulty: "Hard",
      questions: [
        { q: "If all cats are animals and all animals have life, what is the conclusion?", options: ["Some cats have life", "All cats have life", "No cats have life", "Cannot determine"], correct: 1 },
        { q: "Find the next number: 2, 4, 8, 16, ?", options: ["24", "32", "48", "64"], correct: 1 },
        { q: "Which word is different from others?", options: ["Run", "Walk", "Sit", "Speak"], correct: 2 },
        { q: "If A > B, B > C, then which is true?", options: ["C > A", "A > C", "B > A", "C = A"], correct: 1 },
        { q: "Complete the series: 1, 4, 9, 16, 25, ?", options: ["35", "36", "40", "45"], correct: 1 }
      ]
    },
    {
      id: 3,
      title: "Verbal Ability",
      difficulty: "Medium",
      questions: [
        { q: "Synonym of 'Abundant' is:", options: ["Scarce", "Plentiful", "Rare", "Limited"], correct: 1 },
        { q: "Which sentence is grammatically correct?", options: ["He go to school", "He goes to school", "He going to school", "He have gone"], correct: 1 },
        { q: "Antonym of 'Bright' is:", options: ["Light", "Dark", "Shiny", "Clear"], correct: 1 },
        { q: "Synonym of 'Benevolent' is:", options: ["Cruel", "Kind", "Angry", "Lazy"], correct: 1 },
        { q: "Fill in the blank: He is _____ tall for his age.", options: ["too", "two", "to", "tue"], correct: 0 }
      ]
    },
    {
      id: 4,
      title: "Percentages & Profit/Loss",
      difficulty: "Medium",
      questions: [
        { q: "A shopkeeper buys an article for Rs. 400 and sells it for Rs. 500. What is his profit percentage?", options: ["20%", "25%", "30%", "35%"], correct: 1 },
        { q: "If the cost price is Rs. 800 and profit is 25%, what is the selling price?", options: ["Rs. 900", "Rs. 1000", "Rs. 1100", "Rs. 1200"], correct: 1 },
        { q: "A trader bought 2 horses for Rs. 39,000. He sold one at 20% loss and another at 15% profit. If selling price of each horse is same, then the cost price of first horse is?", options: ["Rs. 21,000", "Rs. 18,000", "Rs. 15,000", "Rs. 24,000"], correct: 0 },
        { q: "A shopkeeper marks his goods 40% above cost price and gives a discount of 20%. What is his profit percent?", options: ["10%", "12%", "15%", "18%"], correct: 1 },
        { q: "If 20% of a number is 40, what is the number?", options: ["100", "150", "200", "250"], correct: 2 }
      ]
    },
    {
      id: 5,
      title: "Ratio & Proportion",
      difficulty: "Hard",
      questions: [
        { q: "The ratio between two numbers is 2:11. If the difference between the numbers is 81, find the smaller number.", options: ["16", "18", "20", "22"], correct: 1 },
        { q: "A number is twice a second number which in turn is 3 times the third number. Find the ratio.", options: ["6:3:1", "2:3:5", "2:3:6", "3:2:1"], correct: 0 },
        { q: "In a mixture of 60 litres, the ratio of milk and water is 2:1. If this ratio is to be 1:2, how many litres of water to be added?", options: ["30 litres", "50 litres", "60 litres", "40 litres"], correct: 2 },
        { q: "A and B together have Rs. 1210. If 1/3 of A's amount is equal to 1/2 of B's amount, how much amount does B have?", options: ["Rs. 450", "Rs. 480", "Rs. 510", "Rs. 550"], correct: 1 },
        { q: "Two numbers are respectively 20% and 50% more than a third number. What is the ratio of the two numbers?", options: ["4:5", "5:6", "6:7", "7:8"], correct: 1 }
      ]
    },
    {
      id: 6,
      title: "Simple Interest",
      difficulty: "Medium",
      questions: [
        { q: "What will be the simple interest on Rs. 1200 for 3 years at 8% per annum?", options: ["Rs. 180", "Rs. 240", "Rs. 288", "Rs. 360"], correct: 2 },
        { q: "If the simple interest on Rs. 1000 for 2 years is Rs. 200, what is the rate of interest per annum?", options: ["5%", "10%", "15%", "20%"], correct: 1 },
        { q: "Reena took a loan of Rs. 1200 with simple interest for as many years as the rate of interest. If she paid Rs. 432 as interest, what was the rate of interest?", options: ["6%", "7%", "8%", "9%"], correct: 0 },
        { q: "At what rate percent per annum simple interest will a sum of Rs. 2000 become Rs. 2600 in 3 years?", options: ["8%", "10%", "12%", "15%"], correct: 1 },
        { q: "Simple interest on a sum is 1/9 of the principal. If the rate per annum and time period (in years) are equal, what is the rate per annum?", options: ["1/3 %", "3.33%", "10%", "9%"], correct: 1 }
      ]
    },
    {
      id: 7,
      title: "Time, Speed & Distance",
      difficulty: "Medium",
      questions: [
        { q: "A car travels 240 km in 3 hours. What is its speed?", options: ["70 km/h", "80 km/h", "90 km/h", "100 km/h"], correct: 1 },
        { q: "A train travels at 60 km/h for 2 hours. How far does it travel?", options: ["100 km", "110 km", "120 km", "130 km"], correct: 2 },
        { q: "If a person walks at 5 km/h, how much time will it take to cover 25 km?", options: ["4 hours", "5 hours", "6 hours", "7 hours"], correct: 1 },
        { q: "A cyclist covers 24 km in 2 hours. What is his speed?", options: ["10 km/h", "12 km/h", "14 km/h", "16 km/h"], correct: 1 },
        { q: "If a bus travels at 50 km/h, how long will it take to cover 200 km?", options: ["3 hours", "4 hours", "5 hours", "6 hours"], correct: 1 }
      ]
    }
  ];

  const interviewQuestions = [
    {
      id: 1,
      category: "HR Questions",
      questions: [
        { q: "Tell me about yourself.", a: "Structure your answer with: background (education, hometown), current role/studies, key achievements (projects, skills), and career goals. Keep it 1-2 minutes. Example: 'I'm a graduate from Delhi University with a degree in Computer Science. I have strong skills in Java and web development. During my internship at XYZ, I developed a project management system that reduced tracking time by 30%. I'm passionate about building scalable applications and excited to start my career here.'" },
        { q: "Why do you want to work with us?", a: "Research the company thoroughly. Mention: specific projects they've done, company values/culture, technologies they use, career growth opportunities. Example: 'Your company is known for innovation in AI and has recently launched excellent products. I admire your company culture of continuous learning and your commitment to open-source projects. I'm particularly interested in contributing to your data analytics team.'" },
        { q: "What are your strengths and weaknesses?", a: "Strengths: Pick 2-3 real strengths with examples (e.g., 'I'm detail-oriented - I catch bugs others miss' or 'I'm a quick learner - I learned React in 2 weeks'). Weaknesses: Choose ones that aren't critical to the job. Show improvement: 'I used to struggle with public speaking, so I joined a Toastmasters club and now I'm comfortable presenting to groups.'" },
        { q: "Where do you see yourself in 5 years?", a: "Show ambition but stay realistic. Example: 'In 5 years, I see myself as a senior developer contributing to important projects. I want to keep learning new technologies, possibly mentor junior developers, and gradually take on more leadership responsibilities. I'm also interested in understanding the business side of development.'" },
        { q: "How do you handle stress or pressure at work?", a: "Give a specific example using STAR method. 'In college, during a project deadline, I was under pressure with 3 days left and 40% of work remaining. I prioritized tasks, worked systematically, sought help from teammates, and we delivered on time. I learned that breaking big problems into smaller chunks helps manage stress.'" },
        { q: "Tell me about a time you made a mistake and how you handled it.", a: "Use STAR method. Example: 'In my internship, I deleted production data accidentally. Instead of panicking, I immediately informed my manager, checked the backup system, restored the data, and learned to be more careful with production access. It taught me the importance of double-checking critical operations.'" }
      ]
    },
    {
      id: 2,
      category: "Technical Questions",
      questions: [
        { q: "Explain your experience with [relevant technology].", a: "Be specific about technologies you know. Structure: 'I have X months/years experience with Java. I've built Y projects using it, including [project name] where I used concepts like OOP, Collections, and exception handling. The most challenging part was implementing multithreading, which I learned by reading documentation and practicing. I'm comfortable with core Java concepts and ready to learn frameworks like Spring.'" },
        { q: "What is Object-Oriented Programming (OOP)?", a: "OOP is a programming approach using objects and classes. Key concepts: 1) Encapsulation - bundling data and methods together, 2) Inheritance - classes inheriting properties from parent classes, 3) Polymorphism - objects taking multiple forms, 4) Abstraction - hiding complex details. Example: 'A Car class encapsulates properties like speed, color and methods like accelerate(), brake(). A Sports Car can inherit from Car and override accelerate() for faster speed.'" },
        { q: "Difference between ArrayList and LinkedList in Java?", a: "'ArrayList is backed by an array - good for random access (O(1)) but slow for insertions/deletions in middle (O(n)). LinkedList is backed by doubly-linked nodes - slower random access (O(n)) but fast insertion/deletion at beginning (O(1)). Use ArrayList when you do more reading, LinkedList when you do more insertions/deletions in middle.'" },
        { q: "What is exception handling and why is it important?", a: "'Exception handling manages runtime errors gracefully. Without it, one error crashes the entire program. We use try-catch blocks to catch exceptions, finally blocks to cleanup resources, and throw statements to create custom exceptions. Example: try { int x = 10/0; } catch(ArithmeticException e) { System.out.println(\"Cannot divide by zero\"); } This prevents crash and shows user-friendly message.'" },
        { q: "Explain the concept of inheritance in Java.", a: "'Inheritance allows classes to inherit properties and methods from parent classes, reducing code duplication. Example: Animal class has properties like name, age and method eat(). Dog class inherits from Animal using extends keyword, so Dog automatically gets eat() and can add its own method bark(). Dog dog = new Dog(); dog.eat(); dog.bark(); Types: Single (one parent), Multilevel (parent->child->grandchild), Hierarchical (one parent, multiple children).'" },
        { q: "What are collections in Java? Give examples.", a: "'Collections are containers to store multiple objects. Types: 1) List (ordered, allows duplicates) - ArrayList, LinkedList, 2) Set (unordered, no duplicates) - HashSet, TreeSet, 3) Map (key-value pairs) - HashMap, TreeMap. Example: List<String> fruits = new ArrayList<>(); fruits.add(\"Apple\"); fruits.add(\"Banana\"); for(String fruit : fruits) System.out.println(fruit);'" }
      ]
    },
    {
      id: 3,
      category: "Behavioral Questions",
      questions: [
        { q: "Tell me about a time you faced a challenging problem. How did you solve it?", a: "Use STAR method. Situation: 'During my college project, I needed to build a student management system but didn't know how to work with databases.' Task: 'I had 2 weeks to complete it.' Action: 'I watched tutorials, read documentation, asked seniors for help, and broke the problem into smaller parts - first learned MySQL, then JDBC, then integrated with my Java application.' Result: 'Successfully completed the project with database connectivity, scoring 95%. I learned that breaking big problems and seeking help accelerates learning.'" },
        { q: "Describe a time you worked in a team. What was your role?", a: "Show teamwork and collaboration. Example: 'In my college project team of 4, I was the backend developer. One teammate struggled with frontend, so I helped them debug React code. Another member had excellent UI skills - I learned from them. I also documented APIs so everyone could understand the system easily. Our effective communication and mutual help led to excellent results. I learned that success depends on team synergy, not individual brilliance.'" },
        { q: "Tell me about a time you learned something new quickly.", a: "Show learning ability and initiative. 'My project required learning React, which I had never used. I gave myself 1 week to learn basics. I practiced with online tutorials, built a small project, and learned through doing. By the deadline, I successfully built the project's UI using React. This showed me that with focused effort and practical practice, I can quickly pick up new technologies.'" },
        { q: "Give an example of when you went above and beyond.", a: "Show initiative and extra effort. 'In my internship, the task was to fix bugs in the application. Instead of just fixing them, I created a testing checklist and identified 5 new edge cases that could cause issues. I fixed those proactively. My manager appreciated this initiative and gave me more challenging tasks. I learned that just completing assigned work isn't enough - going extra shows commitment and grows responsibilities.'" },
        { q: "Tell me about a time you disagreed with someone and how you handled it.", a: "Show maturity and communication skills. 'During a project discussion, I disagreed with my peer's approach - I thought my idea was more efficient. Instead of arguing, I listened to their perspective, explained my concerns respectfully, and suggested we test both approaches. Their method had some advantages I hadn't considered. We combined both ideas and got the best solution. I learned that disagreements often lead to better solutions when handled respectfully.'" },
        { q: "How do you handle feedback or criticism?", a: "Show openness to improvement. 'In my internship, my manager reviewed my code and pointed out I wasn't following company coding standards. Instead of getting defensive, I asked for guidance, studied the standards document thoroughly, and re-did my code following them. I also implemented a self-checklist before submitting future code. Feedback is valuable - it shows areas for growth. I embrace constructive criticism.'" }
      ]
    },
    {
      id: 4,
      category: "Aptitude & Problem-Solving",
      questions: [
        { q: "How would you approach learning a new programming framework?", a: "Show structured thinking: '1) Understand the basics - read official documentation and tutorials, 2) Build a small project to practice, 3) Read existing code in the framework, 4) Identify key patterns and best practices, 5) Build a complex project to master it. For example, to learn Spring Framework, I'd first learn bean creation, dependency injection, then build a REST API, study how Spring handles security, and finally build a complete application.'" },
        { q: "Suppose you have a bug in production code. What's your approach?", a: "Show problem-solving: '1) Reproduce the issue - understand when and why it happens, 2) Check recent changes - what changed before the bug appeared, 3) Debug systematically - use logging and debugging tools to find exact location, 4) Understand root cause - not just the symptom, 5) Fix and test thoroughly - make sure fix works and doesn't break anything else, 6) Document the issue and solution for future reference.'" },
        { q: "How do you decide which data structure to use for a problem?", a: "Show analytical thinking: 'I consider operation costs - if I need fast search, I use HashSet (O(1)). If I need ordered data with fast insertion, I use TreeSet. If I need frequent access by index, I use ArrayList (O(1) access vs O(n) for LinkedList). Example: For storing unique user IDs and checking membership quickly, I'd use HashSet. For storing marks of students needing them sorted, I'd use TreeSet.'" },
        { q: "Tell me about your biggest technical achievement.", a: "Show technical depth: 'In my college project, I built a real-time chat application using Java, WebSockets, and MySQL. The challenging part was handling 100+ concurrent users. I optimized the database queries using indexing, implemented connection pooling, and used multithreading for parallel message processing. The system successfully handled 500+ concurrent connections. This taught me importance of performance optimization and scalability.'" },
        { q: "How do you stay updated with new technologies?", a: "Show continuous learning: 'I regularly read tech blogs like Medium and GeeksforGeeks. I follow GitHub trending projects, watch YouTube tutorials, and practice coding on platforms like LeetCode. I also try to build small projects using new frameworks to understand them practically. I'm part of a developer community where we discuss new technologies and share experiences. Continuous learning is crucial in tech.'" }
      ]
    },
    {
      id: 5,
      category: "Company & Role Specific",
      questions: [
        { q: "What interests you about this company?", a: "Research the company: 'I'm impressed by [company name]'s innovative projects, particularly [specific project]. Your commitment to [value] aligns with my goals. I've used your [product/technology], and I admire how it solves real problems. I'm excited about the role because it offers opportunity to work with [technology/team], which I'm passionate about. I believe my skills in [your strength] can contribute meaningfully to your team.'" },
        { q: "What excites you about this specific role?", a: "Connect your skills to role requirements: 'The role involves building backend APIs using Java and Spring, which aligns perfectly with my experience and interests. I'm particularly excited about the scalability challenges you mentioned - optimizing systems for millions of users is fascinating. I'm also impressed that the team values code quality and continuous learning, which matches my approach to development.'" },
        { q: "What are your salary expectations?", a: "Research salary ranges first, then answer: 'Based on my research, industry standards for this role in this location are [range]. Considering my skills in [technologies], internship experience, and college GPA, I'd expect [your range]. However, I'm flexible and open to discussion. Beyond salary, I'm interested in growth opportunities, learning culture, and challenging projects.'" },
        { q: "Do you have any questions for us?", a: "Always have 3-4 prepared questions: '1) What does a typical day look like for someone in this role? 2) How does your team approach code reviews and quality? 3) What technologies is the team planning to adopt? 4) How do you support continuous learning and career growth? 5) What are the biggest challenges this team is facing right now?' Asking good questions shows genuine interest and curiosity.'" },
        { q: "How would you handle working with legacy code?", a: "Show pragmatism: 'Legacy code can be challenging but often runs critical business functions. I'd start by understanding why it was written that way - constraints and context matter. I'd document the logic, write tests to ensure changes don't break functionality, then gradually refactor if possible. I'd balance between innovation and stability - not all legacy code needs rewriting if it works reliably. The goal is maintainability and adding new features, not perfection.'" }
      ]
    }
  ];

  const resumeTemplates = [
    {
      id: 1,
      name: 'Professional Blue',
      description: 'Clean corporate style with blue accent - Perfect for IT & Tech',
      category: 'template',
      preview: 'bg-blue'
    },
    {
      id: 2,
      name: 'Modern Minimalist',
      description: 'Contemporary design - Best for startups & innovation roles',
      category: 'template',
      preview: 'bg-minimal'
    },
    {
      id: 3,
      name: 'Executive Black',
      description: 'Premium design with black header - For leadership positions',
      category: 'template',
      preview: 'bg-black'
    },
    {
      id: 4,
      name: 'Creative Colorful',
      description: 'Vibrant design with accent colors - For creative professionals',
      category: 'template',
      preview: 'bg-color'
    },
    {
      id: 5,
      name: 'Classic Gray',
      description: 'Timeless design - Works for all industries',
      category: 'template',
      preview: 'bg-gray'
    },
    {
      id: 6,
      name: 'Tech Green',
      description: 'Tech-focused with green accent - For developers & engineers',
      category: 'template',
      preview: 'bg-green'
    },
    {
      id: 7,
      name: 'Elegant Purple',
      description: 'Premium look with purple accents - For consultants & managers',
      category: 'template',
      preview: 'bg-purple'
    },
    {
      id: 8,
      name: 'Simple Clean',
      description: 'ATS-optimized minimalist - Best for automated scanning',
      category: 'template',
      preview: 'bg-simple'
    },
    {
      id: 9,
      name: 'Modern Gradient',
      description: 'Gradient design - For creative & UI/UX roles',
      category: 'template',
      preview: 'bg-gradient'
    },
    {
      id: 10,
      name: 'Corporate Red',
      description: 'Professional with red accent - For sales & business roles',
      category: 'template',
      preview: 'bg-red'
    },
    {
      id: 11,
      name: 'Academic Style',
      description: 'Formal layout - For education & research positions',
      category: 'template',
      preview: 'bg-academic'
    },
    {
      id: 12,
      name: 'Modern Orange',
      description: 'Energetic design with orange accent - For marketing roles',
      category: 'template',
      preview: 'bg-orange'
    },
    {
      id: 13,
      name: 'Sleek Teal',
      description: 'Modern teal design - For tech & design roles',
      category: 'template',
      preview: 'bg-teal'
    },
    {
      id: 14,
      name: 'Professional Indigo',
      description: 'Premium indigo design - For consultants',
      category: 'template',
      preview: 'bg-indigo'
    },
    {
      id: 15,
      name: 'Modern Pink',
      description: 'Contemporary pink design - For creative professionals',
      category: 'template',
      preview: 'bg-pink'
    },
    {
      id: 16,
      name: 'Bold Cyan',
      description: 'Eye-catching cyan design - For tech & innovation',
      category: 'template',
      preview: 'bg-cyan'
    }
  ];

  const resumeResources = [
    { 
      id: 1, 
      type: 'guide', 
      title: 'Complete Resume Writing Guide', 
      desc: 'Comprehensive 50-page guide covering all aspects of resume writing',
      link: 'https://example.com/guides/resume-writing.pdf'
    },
    { 
      id: 2, 
      type: 'template', 
      title: 'Word Resume Template - Professional',
      desc: 'Editable MS Word resume template',
      link: 'https://example.com/templates/professional.docx'
    },
    { 
      id: 3, 
      type: 'guide', 
      title: 'ATS Optimization Guide',
      desc: 'How to optimize your resume for Applicant Tracking Systems',
      link: 'https://example.com/guides/ats-guide.pdf'
    },
    { 
      id: 4, 
      type: 'template', 
      title: 'Cover Letter Template',
      desc: 'Professional cover letter template with examples',
      link: 'https://example.com/templates/cover-letter.docx'
    },
    { 
      id: 5, 
      type: 'guide', 
      title: 'Action Verbs for Resume',
      desc: '100+ powerful action verbs to use in your resume',
      link: 'https://example.com/guides/action-verbs.pdf'
    },
    { 
      id: 6, 
      type: 'template', 
      title: 'Excel Template - Skills Tracker',
      desc: 'Track your skills development over time',
      link: 'https://example.com/templates/skills-tracker.xlsx'
    },
    { 
      id: 7, 
      type: 'guide', 
      title: 'Interview Preparation Checklist',
      desc: 'Complete checklist before your interview',
      link: 'https://example.com/guides/interview-checklist.pdf'
    },
    { 
      id: 8, 
      type: 'template', 
      title: 'Chronological Resume Format',
      desc: 'Traditional chronological resume template',
      link: 'https://example.com/templates/chronological.docx'
    }
  ];

  const handleQuizAnswer = (questionIndex, optionIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex
    }));
  };

  const calculateScore = () => {
    if (!activeQuiz) return 0;
    const quiz = quizzes.find(q => q.id === activeQuiz);
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) score++;
    });
    return score;
  };

  const startQuiz = (quizId) => {
    setActiveQuiz(quizId);
    setQuizAnswers({});
    setShowResults(false);
  };

  const submitQuiz = () => {
    setShowResults(true);
  };

  const handleResumeChange = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const downloadResourcePDF = (resource) => {
    // Create a download simulation
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(`This is a sample file.\n\nFor ${resource.title}:\n${resource.desc}\n\nVisit the website to download the actual file.`));
    element.setAttribute('download', `${resource.title.replace(/\s+/g, '_')}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadResumePDF = () => {
    const element = document.getElementById('resume-preview');
    const printWindow = window.open('', '', 'height=600,width=900');
    printWindow.document.write('<html><head><title>Resume</title>');
    printWindow.document.write('<style>body { font-family: "Calibri", Arial, sans-serif; margin: 20px; line-height: 1.6; color: #333; } .section-title { font-weight: bold; font-size: 14px; margin-top: 15px; margin-bottom: 8px; border-bottom: 2px solid #06b6d4; padding-bottom: 5px; } .contact-info { text-align: center; margin-bottom: 15px; border-bottom: 2px solid #06b6d4; padding-bottom: 10px; } .contact-info h1 { margin: 0; font-size: 24px; color: #06b6d4; } .contact-info p { margin: 3px 0; font-size: 12px; } .section-content { margin-left: 0; } .experience-item { margin-bottom: 10px; } .experience-item strong { color: #06b6d4; }</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  const ResumeTemplate = ({ templateId }) => {
    const baseStyle = {
      padding: '40px',
      backgroundColor: '#ffffff',
      color: '#333',
      fontFamily: '"Calibri", Arial, sans-serif',
      lineHeight: '1.6'
    };

    const templates = {
      1: (
        <div id="resume-preview" style={baseStyle}>
          <div style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '3px solid #06b6d4', paddingBottom: '15px' }}>
            <h1 style={{ margin: '0 0 5px 0', fontSize: '28px', color: '#06b6d4' }}>{resumeData.fullName}</h1>
            <p style={{ margin: '0', fontSize: '11px', color: '#666', letterSpacing: '0.5px' }}>
              {resumeData.email} | {resumeData.phone} | {resumeData.location}
            </p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '2px solid #06b6d4', paddingBottom: '5px', marginBottom: '8px', color: '#06b6d4' }}>PROFESSIONAL SUMMARY</h3>
            <p style={{ margin: '0', fontSize: '11px', lineHeight: '1.5' }}>{resumeData.summary}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '2px solid #06b6d4', paddingBottom: '5px', marginBottom: '8px', color: '#06b6d4' }}>TECHNICAL SKILLS</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.skills}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '2px solid #06b6d4', paddingBottom: '5px', marginBottom: '8px', color: '#06b6d4' }}>PROFESSIONAL EXPERIENCE</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.experience}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '2px solid #06b6d4', paddingBottom: '5px', marginBottom: '8px', color: '#06b6d4' }}>EDUCATION</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.education}</p>
          </div>
          <div>
            <h3 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '2px solid #06b6d4', paddingBottom: '5px', marginBottom: '8px', color: '#06b6d4' }}>PROJECTS</h3>
            <p style={{ margin: '0', fontSize: '11px', whiteSpace: 'pre-wrap' }}>{resumeData.projects}</p>
          </div>
        </div>
      ),
      2: (
        <div id="resume-preview" style={{ ...baseStyle, backgroundColor: '#f8f9fa' }}>
          <div style={{ backgroundColor: '#0ea5e9', color: 'white', padding: '25px', marginLeft: '-40px', marginRight: '-40px', marginTop: '-40px', marginBottom: '20px' }}>
            <h1 style={{ margin: '0 0 3px 0', fontSize: '26px', fontWeight: 'bold' }}>{resumeData.fullName}</h1>
            <p style={{ margin: '0', fontSize: '11px', opacity: '0.95' }}>
              {resumeData.email} • {resumeData.phone} • {resumeData.location}
            </p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#0ea5e9', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Summary</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.summary}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#0ea5e9', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Skills</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.skills}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#0ea5e9', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Experience</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.experience}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#0ea5e9', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Education</h3>
            <p style={{ margin: '0', fontSize: '11px' }}>{resumeData.education}</p>
          </div>
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#0ea5e9', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Projects</h3>
            <p style={{ margin: '0', fontSize: '11px', whiteSpace: 'pre-wrap' }}>{resumeData.projects}</p>
          </div>
        </div>
      ),
      3: (
        <div id="resume-preview" style={{ ...baseStyle, backgroundColor: '#f5f5f5' }}>
          <div style={{ backgroundColor: '#1a1a1a', color: 'white', padding: '25px', marginLeft: '-40px', marginRight: '-40px', marginTop: '-40px', marginBottom: '20px' }}>
            <h1 style={{ margin: '0 0 3px 0', fontSize: '26px', fontWeight: 'bold', letterSpacing: '2px' }}>{resumeData.fullName}</h1>
            <p style={{ margin: '0', fontSize: '11px', opacity: '0.9' }}>
              {resumeData.email} • {resumeData.phone} • {resumeData.location}
            </p>
          </div>
          <div style={{ marginBottom: '14px' }}>
            <p style={{ margin: '0', fontSize: '11px', lineHeight: '1.6' }}>{resumeData.summary}</p>
          </div>
          <p style={{ margin: '8px 0', fontSize: '12px', fontWeight: 'bold', color: '#1a1a1a' }}>TECHNICAL SKILLS</p>
          <p style={{ margin: '0 0 14px 0', fontSize: '11px' }}>{resumeData.skills}</p>
          <p style={{ margin: '8px 0', fontSize: '12px', fontWeight: 'bold', color: '#1a1a1a' }}>PROFESSIONAL EXPERIENCE</p>
          <p style={{ margin: '0 0 14px 0', fontSize: '11px' }}>{resumeData.experience}</p>
          <p style={{ margin: '8px 0', fontSize: '12px', fontWeight: 'bold', color: '#1a1a1a' }}>EDUCATION</p>
          <p style={{ margin: '0 0 14px 0', fontSize: '11px' }}>{resumeData.education}</p>
          <p style={{ margin: '8px 0', fontSize: '12px', fontWeight: 'bold', color: '#1a1a1a' }}>PROJECTS</p>
          <p style={{ margin: '0', fontSize: '11px', whiteSpace: 'pre-wrap' }}>{resumeData.projects}</p>
        </div>
      )
    };

    return templates[templateId] || templates[1];
  };

  const filteredResources = resumeFilter === 'all' 
    ? resumeResources 
    : resumeResources.filter(r => r.type === resumeFilter);

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#e2e8f0', minHeight: '100vh', fontFamily: "'Sora', sans-serif" }}>
      {/* Navigation */}
      <nav style={{ 
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        borderBottom: '1px solid #334155',
        padding: '1.5rem 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            PlacePath
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {['home', 'quizzes', 'interview', 'resume'].map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setActiveQuiz(null); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: activeTab === tab ? '#06b6d4' : '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: activeTab === tab ? '600' : '400',
                  textTransform: 'capitalize',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  transition: 'all 0.3s ease',
                  backgroundColor: activeTab === tab ? 'rgba(6, 182, 212, 0.1)' : 'transparent'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Home Section */}
      {activeTab === 'home' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '1rem', background: 'linear-gradient(135deg, #06b6d4, #0ea5e9, #6366f1)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Your Path to Success
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto' }}>
              Master aptitude, excel in interviews, and build the perfect resume. Everything you need to land your dream job.
            </p>
            <button
              onClick={() => setActiveTab('quizzes')}
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                color: '#0f172a',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 20px 25px -5px rgba(6, 182, 212, 0.3)'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Start Preparing
            </button>
          </div>

          {/* Feature Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {[
              { icon: Target, title: 'Aptitude Quizzes', desc: '35 questions across 7 different topics', color: '#06b6d4' },
              { icon: Users, title: 'Interview Prep', desc: '28 curated Q&As from 5 categories', color: '#0ea5e9' },
              { icon: FileText, title: 'Resume Builder', desc: '16 professional templates + resources', color: '#6366f1' }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  style={{
                    background: `linear-gradient(135deg, rgba(${feature.color === '#06b6d4' ? '6, 182, 212' : feature.color === '#0ea5e9' ? '14, 165, 233' : '99, 102, 241'}, 0.1), rgba(${feature.color === '#06b6d4' ? '6, 182, 212' : feature.color === '#0ea5e9' ? '14, 165, 233' : '99, 102, 241'}, 0.05))`,
                    border: `1px solid rgba(${feature.color === '#06b6d4' ? '6, 182, 212' : feature.color === '#0ea5e9' ? '14, 165, 233' : '99, 102, 241'}, 0.3)`,
                    padding: '2rem',
                    borderRadius: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.borderColor = `rgba(${feature.color === '#06b6d4' ? '6, 182, 212' : feature.color === '#0ea5e9' ? '14, 165, 233' : '99, 102, 241'}, 0.6)`;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = `rgba(${feature.color === '#06b6d4' ? '6, 182, 212' : feature.color === '#0ea5e9' ? '14, 165, 233' : '99, 102, 241'}, 0.3)`;
                  }}
                >
                  <Icon size={40} style={{ color: feature.color, marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.5rem' }}>{feature.title}</h3>
                  <p style={{ color: '#94a3b8' }}>{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quizzes Section */}
      {activeTab === 'quizzes' && !activeQuiz && (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '3rem' }}>Aptitude Quizzes</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {quizzes.map(quiz => (
              <div
                key={quiz.id}
                style={{
                  background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                  border: '1px solid #334155',
                  borderRadius: '1rem',
                  padding: '2rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#06b6d4';
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.2)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#334155';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '700' }}>{quiz.title}</h3>
                  <span style={{ 
                    background: quiz.difficulty === 'Hard' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)',
                    color: quiz.difficulty === 'Hard' ? '#fca5a5' : '#86efac',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '0.25rem',
                    fontSize: '0.85rem',
                    fontWeight: '600'
                  }}>
                    {quiz.difficulty}
                  </span>
                </div>
                <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>{quiz.questions.length} Questions</p>
                <button
                  onClick={() => startQuiz(quiz.id)}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '0.5rem',
                    color: '#0f172a',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <Play size={16} style={{ display: 'inline', marginRight: '0.5rem' }} /> Start Quiz
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quiz Active Section */}
      {activeTab === 'quizzes' && activeQuiz && (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
          <button
            onClick={() => setActiveQuiz(null)}
            style={{
              background: 'transparent',
              border: '1px solid #475569',
              color: '#94a3b8',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              marginBottom: '2rem',
              transition: 'all 0.3s ease'
            }}
          >
            ← Back to Quizzes
          </button>
          
          {(() => {
            const quiz = quizzes.find(q => q.id === activeQuiz);
            return (
              <div>
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '2rem' }}>{quiz.title}</h2>
                
                {!showResults ? (
                  <>
                    {quiz.questions.map((question, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#1e293b',
                          border: '1px solid #334155',
                          borderRadius: '1rem',
                          padding: '1.5rem',
                          marginBottom: '1.5rem'
                        }}
                      >
                        <p style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>
                          Q{idx + 1}: {question.q}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                          {question.options.map((option, optIdx) => (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizAnswer(idx, optIdx)}
                              style={{
                                background: quizAnswers[idx] === optIdx ? 'linear-gradient(135deg, #06b6d4, #0ea5e9)' : '#0f172a',
                                border: quizAnswers[idx] === optIdx ? '2px solid #06b6d4' : '1px solid #475569',
                                color: quizAnswers[idx] === optIdx ? '#0f172a' : '#e2e8f0',
                                padding: '1rem',
                                borderRadius: '0.5rem',
                                cursor: 'pointer',
                                fontWeight: quizAnswers[idx] === optIdx ? '600' : '400',
                                transition: 'all 0.3s ease'
                              }}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={submitQuiz}
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                        border: 'none',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        color: '#0f172a',
                        fontWeight: '700',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Submit Quiz
                    </button>
                  </>
                ) : (
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(14, 165, 233, 0.1))',
                    border: '2px solid #06b6d4',
                    borderRadius: '1rem',
                    padding: '3rem',
                    textAlign: 'center'
                  }}>
                    <Award size={60} style={{ color: '#06b6d4', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Quiz Complete!</h3>
                    <p style={{ fontSize: '1.5rem', color: '#06b6d4', fontWeight: '700', marginBottom: '2rem' }}>
                      Score: {calculateScore()} / {quiz.questions.length}
                    </p>
                    <button
                      onClick={() => setActiveQuiz(null)}
                      style={{
                        background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        color: '#0f172a',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Try Another Quiz
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Interview Section */}
      {activeTab === 'interview' && (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '3rem 2rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '3rem' }}>Interview Preparation</h2>
          
          {interviewQuestions.map(category => (
            <div key={category.id} style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#06b6d4', marginBottom: '1.5rem' }}>
                {category.category}
              </h3>
              {category.questions.map((qa, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '0.75rem',
                    marginBottom: '1rem',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <button
                    onClick={() => setExpandedQuestion(expandedQuestion === `${category.id}-${idx}` ? null : `${category.id}-${idx}`)}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: '1.5rem',
                      color: '#e2e8f0',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.1)'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <span>{qa.q}</span>
                    <ChevronDown 
                      size={20} 
                      style={{
                        transition: 'transform 0.3s ease',
                        transform: expandedQuestion === `${category.id}-${idx}` ? 'rotate(180deg)' : 'rotate(0)'
                      }}
                    />
                  </button>
                  {expandedQuestion === `${category.id}-${idx}` && (
                    <div style={{
                      background: 'rgba(6, 182, 212, 0.05)',
                      borderTop: '1px solid #334155',
                      padding: '1.5rem',
                      color: '#cbd5e1',
                      fontSize: '0.95rem',
                      lineHeight: '1.6'
                    }}>
                      {qa.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Resume Section */}
      {activeTab === 'resume' && (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem 2rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>Resume Builder</h2>
          
          {resumeMode === 'browse' && (
            <>
              <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '2rem', color: '#06b6d4' }}>Choose Your Template</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                {resumeTemplates.map((template, idx) => (
                  <div
                    key={template.id}
                    style={{
                      background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                      border: '2px solid #334155',
                      borderRadius: '1rem',
                      padding: '1.5rem',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#06b6d4';
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.2)';
                      e.currentTarget.style.transform = 'translateY(-5px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = '#334155';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    onClick={() => { setSelectedTemplate([1, 2, 3][idx % 3] || 1); setResumeMode('edit'); }}
                  >
                    <div style={{ width: '100%', height: '120px', backgroundColor: '#0f172a', borderRadius: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #475569' }}>
                      <FileText size={40} color="#06b6d4" />
                    </div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>{template.name}</h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0' }}>{template.description}</p>
                    <button
                      style={{
                        marginTop: '1rem',
                        width: '100%',
                        background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                        border: 'none',
                        color: '#0f172a',
                        padding: '0.5rem',
                        borderRadius: '0.5rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontSize: '0.85rem'
                      }}
                    >
                      Use Template
                    </button>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '2rem', color: '#06b6d4', borderTop: '1px solid #334155', paddingTop: '2rem' }}>Resources & Guides</h3>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                {['all', 'template', 'guide'].map(filter => (
                  <button
                    key={filter}
                    onClick={() => setResumeFilter(filter)}
                    style={{
                      background: resumeFilter === filter ? 'linear-gradient(135deg, #06b6d4, #0ea5e9)' : '#1e293b',
                      border: resumeFilter === filter ? 'none' : '1px solid #475569',
                      color: resumeFilter === filter ? '#0f172a' : '#e2e8f0',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      fontWeight: '600',
                      textTransform: 'capitalize',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {filteredResources.map(resource => (
                  <div
                    key={resource.id}
                    style={{
                      background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                      border: '1px solid #334155',
                      borderRadius: '1rem',
                      padding: '2rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#6366f1';
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(99, 102, 241, 0.2)';
                      e.currentTarget.style.transform = 'translateY(-5px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = '#334155';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      {resource.type === 'template' ? <FileText size={24} color="#6366f1" /> : <BookOpen size={24} color="#6366f1" />}
                      <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#6366f1', fontWeight: '700' }}>
                        {resource.type}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem' }}>{resource.title}</h3>
                    <p style={{ color: '#94a3b8', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{resource.desc}</p>
                    <button
                      onClick={() => downloadResourcePDF(resource)}
                      style={{
                        width: '100%',
                        background: 'rgba(99, 102, 241, 0.2)',
                        border: '1px solid #6366f1',
                        color: '#a5b4fc',
                        padding: '0.7rem',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        fontSize: '0.9rem'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = '#6366f1';
                        e.target.style.color = '#0f172a';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = 'rgba(99, 102, 241, 0.2)';
                        e.target.style.color = '#a5b4fc';
                      }}
                    >
                      <Download size={14} style={{ display: 'inline', marginRight: '0.5rem' }} /> Download
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {resumeMode === 'edit' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', minHeight: '700px' }}>
              {/* Editor */}
              <div style={{ background: '#1e293b', borderRadius: '1rem', padding: '2rem', border: '1px solid #334155', maxHeight: '800px', overflowY: 'auto' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  <button
                    onClick={() => setResumeMode('browse')}
                    style={{
                      background: 'transparent',
                      border: '1px solid #475569',
                      color: '#94a3b8',
                      padding: '0.5rem 1rem',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setResumeMode('preview')}
                    style={{
                      background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                      border: 'none',
                      color: '#0f172a',
                      padding: '0.5rem 1rem',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}
                  >
                    <Eye size={14} style={{ display: 'inline', marginRight: '0.3rem' }} /> Preview & Download
                  </button>
                </div>

                <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', color: '#06b6d4' }}>Edit Your Resume</h3>

                {[
                  { label: 'Full Name', field: 'fullName' },
                  { label: 'Email', field: 'email' },
                  { label: 'Phone', field: 'phone' },
                  { label: 'Location', field: 'location' }
                ].map(item => (
                  <div key={item.field} style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.85rem', color: '#cbd5e1', display: 'block', marginBottom: '0.3rem', fontWeight: '500' }}>{item.label}</label>
                    <input
                      type="text"
                      value={resumeData[item.field]}
                      onChange={(e) => handleResumeChange(item.field, e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem',
                        backgroundColor: '#0f172a',
                        border: '1px solid #475569',
                        borderRadius: '0.4rem',
                        color: '#e2e8f0',
                        fontSize: '0.9rem',
                        boxSizing: 'border-box',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>
                ))}

                {[
                  { label: 'Professional Summary', field: 'summary' },
                  { label: 'Technical Skills', field: 'skills' },
                  { label: 'Experience', field: 'experience' },
                  { label: 'Education', field: 'education' },
                  { label: 'Projects', field: 'projects' }
                ].map(item => (
                  <div key={item.field} style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.85rem', color: '#cbd5e1', display: 'block', marginBottom: '0.3rem', fontWeight: '500' }}>{item.label}</label>
                    <textarea
                      value={resumeData[item.field]}
                      onChange={(e) => handleResumeChange(item.field, e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem',
                        backgroundColor: '#0f172a',
                        border: '1px solid #475569',
                        borderRadius: '0.4rem',
                        color: '#e2e8f0',
                        fontSize: '0.9rem',
                        minHeight: '70px',
                        resize: 'vertical',
                        fontFamily: 'inherit',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Preview */}
              <div style={{ background: '#ffffff', borderRadius: '1rem', padding: '0', border: '1px solid #334155', overflow: 'hidden', maxHeight: '800px', overflowY: 'auto' }}>
                <ResumeTemplate templateId={selectedTemplate} />
              </div>
            </div>
          )}

          {resumeMode === 'preview' && (
            <div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                  onClick={() => setResumeMode('edit')}
                  style={{
                    background: 'transparent',
                    border: '1px solid #475569',
                    color: '#94a3b8',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  <Edit2 size={16} style={{ display: 'inline', marginRight: '0.5rem' }} /> Edit Resume
                </button>
                <button
                  onClick={downloadResumePDF}
                  style={{
                    background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
                    border: 'none',
                    color: '#0f172a',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontWeight: '700'
                  }}
                >
                  <Download size={16} style={{ display: 'inline', marginRight: '0.5rem' }} /> Download PDF
                </button>
              </div>

              <div style={{ background: '#ffffff', borderRadius: '1rem', padding: '0', border: '1px solid #334155', minHeight: '700px', overflow: 'hidden' }}>
                <ResumeTemplate templateId={selectedTemplate} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer style={{
        background: '#0f172a',
        borderTop: '1px solid #334155',
        padding: '2rem',
        textAlign: 'center',
        color: '#64748b',
        marginTop: '4rem'
      }}>
        <p>© 2024 PlacePath. Your journey to success starts here. 🚀</p>
      </footer>
    </div>
  );
}