// src/data.js

export const newsData = [
  // ---------------- NEWS (20 Items - 2026 Edition) ----------------
  {
    id: "n1",
    title: "React 21: Auto-Generated UI is Here",
    type: "NEWS",
    snippet: "React 21 uses AI to generate component styling on the fly.",
    content: "The release of React 21 changes everything. With the new <AutoUI> tag, developers just pass a text prompt as a prop, and the framework renders the complete UI in real-time. CSS is officially optional.",
    author: "Dan Abramov",
    date: "Feb 15, 2026",
    readTime: "4 Min Read"
  },
  {
    id: "n2",
    title: "Next.js 17 Drops Traditional Servers",
    type: "NEWS",
    snippet: "Vercel announces Next.js 17 is 100% Edge-native.",
    content: "Next.js 17 has officially removed support for traditional Node.js server environments. Every function, API route, and SSR page now runs exclusively on the Edge, bringing latency down to sub-10ms globally.",
    author: "Lee Robinson",
    date: "Feb 22, 2026",
    readTime: "3 Min Read"
  },
  {
    id: "n3",
    title: "GPT-6 Can Now Deploy Apps",
    type: "NEWS",
    snippet: "From prompt to production in 10 seconds.",
    content: "OpenAI's GPT-6 doesn't just write code anymore. It automatically provisions AWS servers, sets up CI/CD pipelines, and deploys full-stack applications just by analyzing a voice memo.",
    author: "Tech Insider",
    date: "Mar 01, 2026",
    readTime: "5 Min Read"
  },
  {
    id: "n4",
    title: "TypeScript 6.0 Compiles to Wasm",
    type: "NEWS",
    snippet: "Bypass JavaScript entirely with native WebAssembly support.",
    content: "TypeScript 6.0 introduces a revolutionary compiler that transforms TS code directly into WebAssembly. This allows web apps to run at near-native speeds, threatening the dominance of Rust in the browser.",
    author: "Anders Hejlsberg",
    date: "Mar 05, 2026",
    readTime: "4 Min Read"
  },
  {
    id: "n5",
    title: "Figma AI Pushes Directly to GitHub",
    type: "NEWS",
    snippet: "Designers are now officially frontend developers.",
    content: "Figma's new 'Design-to-Prod' feature uses multimodal AI to convert vector designs into perfect React/Tailwind code and automatically opens a Pull Request on GitHub. Frontend devs are sweating.",
    author: "Design Weekly",
    date: "Mar 10, 2026",
    readTime: "6 Min Read"
  },
  { id: "n6", title: "Apple Vision Pro 3 Released", type: "NEWS", snippet: "WebXR is now the default standard for iOS.", content: "Apple's third-generation headset makes 3D web browsing the default. Standard 2D websites are now considered 'legacy' by Safari XR.", author: "XR Weekly", date: "Mar 12, 2026", readTime: "3 Min Read" },
  { id: "n7", title: "Vue 4.0 Rethinks Reactivity", type: "NEWS", snippet: "Quantum reactivity makes Vue the fastest framework.", content: "Vue 4 introduces 'Quantum Reactivity', a memory-safe approach that predicts user interactions before they happen, loading data instantly.", author: "Evan You", date: "Mar 18, 2026", readTime: "4 Min Read" },
  { id: "n8", title: "Bun 3.0 Replaces npm Entirely", type: "NEWS", snippet: "npm market share drops below 10%.", content: "Bun 3.0 has officially won the package manager war. With install speeds 100x faster than npm, developers have universally migrated to bun install.", author: "Jarred Sumner", date: "Mar 20, 2026", readTime: "2 Min Read" },
  { id: "n9", title: "Python Banned in New Enterprise Apps", type: "NEWS", snippet: "Mojo and Rust take over backend development.", content: "Due to speed limitations, major tech companies are officially banning Python for new microservices, moving entirely to Mojo for AI and Rust for logic.", author: "Backend Basics", date: "Mar 22, 2026", readTime: "5 Min Read" },
  { id: "n10", title: "Chrome Kills Third-Party Cookies (For Real This Time)", type: "NEWS", snippet: "After 6 years of delays, it actually happened.", content: "Google Chrome has finally turned off third-party cookies globally. Ad-tech companies are scrambling to implement zero-party data strategies.", author: "Security Weekly", date: "Mar 25, 2026", readTime: "3 Min Read" },
  { id: "n11", title: "Devin-v3 Hired as Senior Dev", type: "NEWS", snippet: "AI agents are now passing 8-hour technical interviews.", content: "Startups are officially hiring AI agents as 'Senior Engineers' on payroll, completing Jira tickets 24/7 without coffee breaks.", author: "AI News", date: "Mar 28, 2026", readTime: "4 Min Read" },
  { id: "n12", title: "Tailwind 5 introduces 4D CSS", type: "NEWS", snippet: "Styling elements across space and time.", content: "Tailwind CSS v5 adds utility classes for time-based animations and spatial audio, making immersive web design as simple as class='audio-bounce-2s'.", author: "Adam Wathan", date: "Mar 30, 2026", readTime: "4 Min Read" },
  { id: "n13", title: "Supabase buys Firebase", type: "NEWS", snippet: "The open-source giant acquires its Google rival.", content: "In a shocking turn of events, Supabase has acquired Firebase from Google, promising to convert all existing NoSQL databases to Postgres automatically.", author: "Tech Crunch", date: "Apr 01, 2026", readTime: "5 Min Read" },
  { id: "n14", title: "SvelteKit dominates Enterprise", type: "NEWS", snippet: "Why Fortune 500 companies are leaving React.", content: "SvelteKit's zero-bundle-size approach has made it the top choice for enterprise e-commerce, citing 40% increases in conversion rates.", author: "Rich Harris", date: "Apr 02, 2026", readTime: "3 Min Read" },
  { id: "n15", title: "Quantum Computing APIs are Live", type: "NEWS", snippet: "AWS offers Qubits-as-a-Service.", content: "Developers can now make API calls to actual quantum computers. Sorting 10 billion records now takes 0.0001 milliseconds.", author: "Cloud Native", date: "Apr 03, 2026", readTime: "6 Min Read" },
  { id: "n16", title: "No-Code Apps hit 50% Market Share", type: "NEWS", snippet: "Half of the App Store was built without writing code.", content: "Platforms like FlutterFlow and Bubble have evolved so much that 50% of the top 100 iOS apps were generated entirely through visual builders.", author: "Mobile Dev", date: "Apr 04, 2026", readTime: "3 Min Read" },
  { id: "n17", title: "WebAssembly Games Rival PS5", type: "NEWS", snippet: "Unreal Engine 6 runs natively in the browser.", content: "With the latest WebGL and Wasm updates, browser games are now pushing ray-traced graphics equivalent to current-gen consoles.", author: "Gaming Tech", date: "Apr 04, 2026", readTime: "4 Min Read" },
  { id: "n18", title: "Are Keyboards Obsolete?", type: "NEWS", snippet: "Neuralink developers code using pure thought.", content: "A new wave of 'Neuro-Devs' are writing 1,000 lines of code per minute simply by visualizing the logic, completely bypassing physical keyboards.", author: "Future Tech", date: "Apr 04, 2026", readTime: "5 Min Read" },
  { id: "n19", title: "The Return of PHP", type: "NEWS", snippet: "PHP 10 makes a massive comeback.", content: "Just when we thought it was dead, PHP 10 introduces a revolutionary async architecture that outperforms Go, causing a massive migration back to standard LAMP stacks.", author: "Web Dev Daily", date: "Apr 04, 2026", readTime: "3 Min Read" },
  { id: "n20", title: "Universal CSS Reset 2026", type: "NEWS", snippet: "One line of CSS to fix all browser quirks.", content: "The W3C has officially standardized the browser reset. * { all: normalize; } is now all you need to start a project.", author: "CSS Tricks", date: "Apr 04, 2026", readTime: "2 Min Read" },

  // ---------------- MEMES (10 Items - 2026 Edition) ----------------
  {
    id: "m1",
    title: "The Prompt Engineer",
    type: "MEME",
    snippet: "Me 'coding' in 2026.",
    content: "My job title is Senior Software Engineer, but my entire day is just typing 'Please make the button red without breaking the database' into an AI.",
    author: "AI Whisperer",
    date: "Mar 15, 2026",
    readTime: "1 Min Read"
  },
  {
    id: "m2",
    title: "Debugging AI Code",
    type: "MEME",
    snippet: "It works, but why?",
    content: "AI: 'I have fixed the bug.' \nMe: 'Show me the code.' \nAI: *Generates 4,000 lines of regex* \nMe: '...I guess we'll just push it to production.'",
    author: "Copilot Victim",
    date: "Mar 18, 2026",
    readTime: "1 Min Read"
  },
  {
    id: "m3",
    title: "Junior Devs in 2026",
    type: "MEME",
    snippet: "What is a 'for loop'?",
    content: "Interviewing a Junior Dev in 2026: \n'Can you reverse a string?' \n'Yes, I just ask GPT-6 to do it.' \n'No, using JavaScript.' \n'What is a JavaScript?'",
    author: "Boomer Coder",
    date: "Mar 21, 2026",
    readTime: "1 Min Read"
  },
  {
    id: "m4",
    title: "Node_Modules Size",
    type: "MEME",
    snippet: "RIP my hard drive.",
    content: "Year 2015: node_modules is 200MB. \nYear 2026: node_modules contains the entire matrix, the DNA sequence of a dinosaur, and takes up 4 Terabytes.",
    author: "Storage Full",
    date: "Mar 25, 2026",
    readTime: "1 Min Read"
  },
  {
    id: "m5",
    title: "The Legacy React Dev",
    type: "MEME",
    snippet: "Back in my day we used useEffect!",
    content: "Telling the new interns how we used to manually manage state with useState and useEffect in 2023. They look at me like I fought in a world war.",
    author: "React Veteran",
    date: "Mar 29, 2026",
    readTime: "1 Min Read"
  },
  { id: "m6", title: "New Framework Fatigue", type: "MEME", snippet: "Not another one...", content: "Me: 'I finally mastered Next.js 17!' \nTwitter: 'Next.js is dead, everyone is using Blazr.js now.' \nMe: *cries in JavaScript*", author: "Tired Dev", date: "Apr 01, 2026", readTime: "1 Min Read" },
  { id: "m7", title: "Serverless Bills", type: "MEME", snippet: "The true cost of the Edge.", content: "My serverless function ran 10 billion times in an infinite loop because the AI wrote a bad condition. I now owe AWS 4.2 million dollars.", author: "Bankrupt Coder", date: "Apr 02, 2026", readTime: "1 Min Read" },
  { id: "m8", title: "Reading Human Code", type: "MEME", snippet: "It's so messy...", content: "When you open an old repository from 2022 and realize a human actually typed all this code by hand. 'Look at these variable names... so primitive.'", author: "Robot Overlord", date: "Apr 03, 2026", readTime: "1 Min Read" },
  { id: "m9", title: "The Standup Meeting", type: "MEME", snippet: "AI reporting its status.", content: "Daily Standup 2026: \nMe: 'I reviewed 2 PRs.' \nAI Dev Agent: 'I have refactored the entire backend, optimized the database, and learned Spanish.'", author: "Scrum Master", date: "Apr 04, 2026", readTime: "1 Min Read" },
  { id: "m10", title: "Localhost vs Production", type: "MEME", snippet: "Some things never change.", content: "Even in 2026 with quantum servers and AI agents... the code STILL works on localhost but crashes immediately in production.", author: "DevOps Hero", date: "Apr 04, 2026", readTime: "1 Min Read" }
];