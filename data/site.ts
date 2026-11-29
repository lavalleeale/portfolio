export const site = {
  name: "Alex Lavallee",
  url: "https://lavallee.one",
  title: "Alex Lavallee | CS + Math at RPI",
  description:
    "Alex Lavallee is a CS and math dual major at RPI and a Submitty contributor. He builds iOS apps, zero-knowledge smart contracts, and systems tools, and is looking for internships and SWE roles.",
  pitch:
    "CS + math at RPI. I build iOS apps, zk smart contracts, NixOS setups, and open-source grading tools at Submitty.",
  email: "alexa@lavallee.one",
  github: "https://github.com/lavalleeale",
  linkedin: "https://www.linkedin.com/in/alexander-lavallee/",
  x: "https://x.com/AlexLavallee7",
  xHandle: "@AlexLavallee7",
};

export type Project = {
  name: string;
  repo: string; // repository name under github.com/lavalleeale
  href?: string; // overrides the default repository link
  summary: string;
  tags: string[];
  language: string;
  stars?: number; // fallback value, refreshed from GitHub at build time when possible
  live?: { label: string; href: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Lemmios",
    repo: "Lemmios",
    summary:
      "A modern Lemmy client for iOS, written in SwiftUI, that aims for the ease of use and elegance of Apollo for Reddit.",
    tags: ["Swift", "SwiftUI", "iOS"],
    language: "Swift",
    stars: 16,
    live: {
      label: "TestFlight",
      href: "https://testflight.apple.com/join/BF7pq1hn",
    },
    featured: true,
  },
  {
    name: "zkAccount",
    repo: "zkaccount",
    summary:
      "Recover the same ERC-4337 smart account from any app with Google, without revealing the Google account onchain. A Noir zero-knowledge proof runs in the browser, and a WebAuthn passkey signs each transaction. Sepolia testnet MVP.",
    tags: ["Solidity", "Noir", "ERC-4337", "WebAuthn"],
    language: "Solidity",
    live: { label: "Live demo", href: "https://zkaccount-demo-a.vercel.app" },
    featured: true,
  },
  {
    name: "Submitty contributions",
    repo: "SubmittyFork",
    href: "https://github.com/Submitty/Submitty",
    summary:
      "Work on Submitty, the open-source grading platform used by universities. It includes live grader status indicators in the TA grading interface and a more stable exam-splitting workflow.",
    tags: ["PHP", "JavaScript", "PostgreSQL"],
    language: "PHP",
    live: { label: "Read the write-up", href: "/blog/submitty" },
    featured: true,
  },
  {
    name: "robocol",
    repo: "robocol",
    summary:
      "A TypeScript library for communicating with FTC robots, and the base for remoteftc, a web interface for controlling them remotely.",
    tags: ["TypeScript", "Robotics"],
    language: "TypeScript",
    stars: 7,
  },
  {
    name: "tunnel",
    repo: "tunnel",
    summary:
      "A TCP tunnel in Go. A client asks the server for a public port, and traffic is multiplexed over one TLS-secured control connection to a local service.",
    tags: ["Go", "Networking", "TLS"],
    language: "Go",
  },
  {
    name: "gorg",
    repo: "gorg",
    summary:
      "A keyboard-driven GTKmm launcher and command center. It searches apps, evaluates expressions, loads plugins, and can hand a query to an OpenAI-compatible endpoint. Packaged with Nix.",
    tags: ["C++", "GTKmm", "Nix"],
    language: "C++",
  },
  {
    name: "wl-paste-cpp",
    repo: "wl-paste-cpp",
    summary:
      "Small Wayland clipboard history tools built on the wlroots data-control protocol: a watcher that stores recent entries and a picker that restores them.",
    tags: ["C++", "Wayland"],
    language: "C++",
  },
  {
    name: "sshca",
    repo: "sshca",
    summary:
      "An SSH certificate authority with a web interface and a command-line tool. It gives people short-lived access to the servers they need, using TypeScript and Go.",
    tags: ["TypeScript", "Go", "Security"],
    language: "TypeScript",
  },
  {
    name: "ContinuousIntegration",
    repo: "ContinuousIntegration",
    summary:
      "A Docker-based CI system that runs a directed acyclic graph of containers, which allows complex multi-stage builds.",
    tags: ["Docker", "JavaScript"],
    language: "JavaScript",
  },
  {
    name: "IaC",
    repo: "IaC",
    summary:
      "Infrastructure as code for my homelab: network-boot installs of Debian and Ubuntu, plus Ansible tasks for services such as Caddy, Immich, and Jellyfin. My NixOS configuration lives in the nixos repo.",
    tags: ["Ansible", "Nix", "Homelab"],
    language: "Nix",
  },
  {
    name: "Lambda",
    repo: "Lambda",
    summary: "A Reddit-style social media site built with Next.js.",
    tags: ["Next.js", "TypeScript"],
    language: "TypeScript",
    live: { label: "Live site", href: "https://lambda.lavallee.one" },
  },
  {
    name: "remoteftc",
    repo: "remoteftc",
    summary:
      "A web interface for controlling FTC robots, with the option of controlling them remotely.",
    tags: ["TypeScript", "Robotics"],
    language: "TypeScript",
    live: { label: "Live site", href: "https://remoteftc.lavallee.one" },
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "Swift", "Go", "C++", "Python", "Solidity", "PHP"],
  },
  {
    group: "Interests",
    items: ["AI", "Cryptography and zk", "Systems", "Developer tools"],
  },
  {
    group: "Tools",
    items: ["Next.js", "SwiftUI", "NixOS", "Docker", "PostgreSQL", "Ansible"],
  },
];
