import { projects } from "./data";
import { architectureKeyByProject, architectures, architectureReviews } from "./architectureData";

const entries = [
  {
    slug: "nexus", title: "Nexus", topic: "Team Workspace with Next.js and Spring Boot",
    audience: "Teams need a shared place to manage work and conversations while keeping records scoped to their own organization.",
    tradeoff: "Nexus keeps its domain modules in one Spring Boot deployment. This simplifies service coordination, while modules share the backend’s release and scaling boundary. REST handles durable records and STOMP carries live updates.",
    change: "The reviewed change records work on workspace authorization and container configuration.",
    components: ["auth", "api", "realtime", "postgres"],
  },
  {
    slug: "securevault", title: "SecureVault", topic: "Browser Encryption with Web Crypto",
    audience: "The vault is designed for people organizing passwords, API keys and private notes who want vault items encrypted before upload.",
    tradeoff: "Deriving the key in the browser keeps the item encryption key out of the server’s storage model. Unlocking instead depends on browser-side key derivation and checking the encrypted verifier. The server still handles item metadata and storage.",
    change: "The reviewed change records work on vault notifications, demo user state and application icons.",
    components: ["crypto", "api", "db", "unlock"],
  },
  {
    slug: "editorial", title: "Editorial", topic: "Collaborative Editing with Yjs and Socket.IO",
    audience: "Editorial serves writers and reviewers who need to edit the same document, leave comments and organize drafts in a shared workspace.",
    tradeoff: "Yjs carries collaborative document changes, while the Express API handles document metadata and related records. Keeping those paths separate lets the editor synchronize changes without replacing the API used for folders, comments and versions.",
    change: "A documented change replaces the retired NVIDIA embedding model used by search.",
    changeRevision: "e3e8dac8a32320a7d0f7a8006921328ac7ed75d2",
    components: ["frontend", "api", "socket", "supabase"],
  },
  {
    slug: "bb84-quantum-messenger", title: "BB84 Quantum Messenger", topic: "Messaging Prototype and Key Exchange Simulation",
    audience: "This project gives students a way to explore messaging and key exchange concepts. The portfolio’s Alice, Bob and Eve walkthrough illustrates which rounds survive basis comparison and how interception affects the measured error rate.",
    tradeoff: "The messaging app and the portfolio simulation are separate demonstrations. The Flask app maintains shared state for chat sessions. The browser simulation focuses on showing the protocol steps without needing the chat server.",
    change: "The reviewed change reconciles legacy messenger database schemas.",
    components: ["server", "db"],
  },
  {
    slug: "unix-utility-toolkit", title: "UNIX System Utility Toolkit", topic: "Linux Desktop Tools and Scheduling Simulations",
    audience: "The toolkit is for Linux desktop users and students who want a graphical entry point to system utilities and a way to compare scheduling algorithms with example workloads.",
    tradeoff: "The Bash launcher and Zenity dialogs keep the interface lightweight. C helpers implement the process and scheduling tools, while host commands and permissions determine which system actions are available.",
    change: "The reviewed change strengthens the toolkit helpers and packaging checks.",
    components: ["launcher", "proc", "sched"],
  },
] as const;

export const caseStudies = entries.map(entry => {
  const project = projects.find(project => project.title === entry.title);
  if (!project) throw new Error(`Missing project data for ${entry.title}`);
  const key = architectureKeyByProject[entry.title];
  const architecture = architectures[key];
  return { ...entry, changeRevision: "changeRevision" in entry ? entry.changeRevision : architectureReviews[key].revision, project, architecture, review: architectureReviews[key], path: `/projects/${entry.slug}` };
});
