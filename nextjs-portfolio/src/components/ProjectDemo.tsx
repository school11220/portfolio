import BB84Demo from "./BB84Demo";
import ProjectVideoDemo from "./ProjectVideoDemo";

export default function ProjectDemo({ title }: { title: string }) {
  switch (title) {
    case "BB84 Quantum Messenger":
      return <BB84Demo />;
    case "SecureVault":
      return <ProjectVideoDemo title="SECUREVAULT / VAULT + GENERATOR WALKTHROUGH" src="/videos/securevault.mp4" poster="/images/securevault-video-poster.png" />;
    case "UNIX System Utility Toolkit":
      return <ProjectVideoDemo title="UNIX TOOLKIT / FEATURE WALKTHROUGH" src="/videos/unix-toolkit.mp4" poster="/images/unix-toolkit-video-poster.png" />;
    default:
      return null;
  }
}
