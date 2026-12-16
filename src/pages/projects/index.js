import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {projects} from '@site/src/data/projects';
import styles from './styles.module.css';

function ProjectCard({project}) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}>
      <div className={styles.cardHeader}>
        <Heading as="h3" className={styles.cardTitle}>
          {project.title}
        </Heading>
        {project.status && (
          <span className={styles.statusBadge}>{project.status}</span>
        )}
      </div>

      <p className={styles.cardDesc}>{project.description}</p>

      <div className={styles.cardFooter}>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
               {tag}
            </span>
          ))}
        </div>
        <span className={styles.linkHint}>GitHub ↗</span>
      </div>
    </a>
  );
}

export default function ProjectsPage() {
  return (
    <Layout title="项目" description="LkuN 的个人开源项目与作品展示">
      <main className="container margin-vert--lg">
        <header className={styles.header}>
          <Heading as="h1">我的项目</Heading>
        </header>

        <section className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </section>
      </main>
    </Layout>
  );
}