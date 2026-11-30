// All site content lives here. Edit this file, not the components.

export const profile = {
  name: "Lloyd Allen",
  location: "Baton Rouge, LA",
  email: "lloydallen597@gmail.com",
  headline: "I build web apps and games you can click, play, and ship.",
  about:
    "I studied computer science at Southern University because I love video games and wanted to build them. Now I split my time between React web apps and small games in JavaScript and Unity, with a focus on clear interfaces and treating users well.",
};

export const links = [
  { label: "GitHub", href: "https://github.com/LloydCode597" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lloyd-allen-a84121192/" },
  { label: "Twitter", href: "https://twitter.com/MadAllen8327006" },
];

export const skills = [
  { group: "Front-end", items: "React, JavaScript, HTML5, CSS3, SCSS, Bootstrap" },
  { group: "Game development", items: "Unity, C#, C++" },
  { group: "Back-end and other", items: "Node.js, Python, Java" },
  { group: "Tools", items: "GitHub Desktop, VS Code, Unity Editor" },
];

// category: "web" | "game". featured: true = large card, false = compact row.
export const projects = [
  { title: "Back Roads", category: "web", featured: true,
    description: "Responsive React single-page app for an adventure-tour company.",
    stack: ["React", "Netlify"], href: "https://backroads-app.netlify.app/" },
  { title: "Grocery List", category: "web", featured: true,
    description: "Create, edit, and delete items in a simple list manager.",
    stack: ["JavaScript", "CRUD"], href: "https://lloydcode597.github.io/Grocery-List/" },
  { title: "Drum Kit", category: "web", featured: false,
    description: "Play drums by key press or click.",
    href: "https://lloydcode597.github.io/Drum-Kite-Project/" },
  { title: "CSS Variables + JS", category: "web", featured: false,
    description: "Live-updating CSS custom properties.",
    href: "https://lloydcode597.github.io/CSS-Variables-with-JS/" },
  { title: "UnderDog", category: "web", featured: false,
    description: "Bootstrap landing page.",
    href: "https://lloydcode597.github.io/UnderDog/" },
  { title: "Space Invaders", category: "game", featured: true,
    description: "Fixed-shooter clone with player movement, firing, alien waves, and collision.",
    stack: ["JavaScript", "Canvas"], href: "https://lloydcode597.github.io/JavaScript-Space-Invaders-Game/" },
  { title: "Simon Game", category: "game", featured: true,
    description: "The classic memory game, rebuilt with game-state logic and sound.",
    stack: ["jQuery", "CSS"], href: "https://lloydcode597.github.io/Simon-Game/" },
  { title: "Dice Game", category: "game", featured: false,
    description: "Two-player dice roller.",
    href: "https://lloydcode597.github.io/Dice-Game/" },
];
