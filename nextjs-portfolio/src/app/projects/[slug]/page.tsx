import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/caseStudies";
import { pageMetadata } from "@/lib/seo";
import ProjectArchitecture from "@/components/ProjectArchitecture";
import ProjectDemo from "@/components/ProjectDemo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  return caseStudies.find(study => study.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { path, title, topic, project, slug } = await getStudy(params);
  return pageMetadata(path, `${title} | ${topic}`, project.description, slug);
}

export default async function ProjectCaseStudy({ params }: Props) {
  const { title, project, audience, architecture, components, tradeoff, review, change, changeRevision } = await getStudy(params);
  return (
    <>
      <div className="crt-overlay" aria-hidden="true" />
      <div className="terminal-window">
        <header className="terminal-bar">
          <div className="traffic-lights" aria-hidden="true"><i /><i /><i /></div>
          <Link className="terminal-path" href="/#work" prefetch={false}><strong>shivam</strong><span>@portfolio: ~/projects</span></Link>
        </header>
        <main className="terminal-content case-study">
          <div className="section-kicker">&gt; project case study</div>
          <h1>{title}</h1>
          <p className="case-intro">{project.description}</p>
          <div className="project-links">
            {project.github && <a href={project.github}>-&gt; {title} repository</a>}
            {project.link && <a href={project.link}>-&gt; open {title}</a>}
            {project.links?.map(link => <a key={link.href} href={link.href}>-&gt; {link.label}</a>)}
            <ProjectDemo title={title} />
            <ProjectArchitecture projectTitle={title} />
          </div>
          <section className="section">
            <h2>Problem and audience</h2>
            <p>{audience}</p>
          </section>
          <section className="section">
            <h2>Architecture and tradeoffs</h2>
            <div className="tags">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
            <p>{architecture.summary}</p>
            <dl className="case-components">
              {architecture.nodes.filter(node => components.some(id => node.id === id)).map(node => (
                <div key={node.id}><dt>{node.title}</dt><dd>{node.detail}</dd></div>
              ))}
            </dl>
            <p>{tradeoff}</p>
          </section>
          <section className="section">
            <h2>Scope and limitations</h2>
            <p>{architecture.caveat}</p>
            <p>{change}</p>
            <a href={`https://github.com/${review.repository}/tree/${review.revision}`}>Reviewed repository snapshot ({review.revision}) ↗</a>
            <p><a href={`https://github.com/${review.repository}/commit/${changeRevision}`}>View the documented change ↗</a></p>
            {review.workingTree && <p>The architecture review also considered local changes beyond this snapshot.</p>}
          </section>
          <Link className="command-button" href="/#work" prefetch={false}>← Back to portfolio projects</Link>
        </main>
      </div>
    </>
  );
}
