import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {profile} from '@site/src/data/profile';
import styles from './index.module.css';

function AuthorHero() {
  return (
    <section className={styles.hero}>
      <img
        src={profile.avatar}
        alt={profile.name}
        className={styles.avatar}
      />
      <Heading as="h1" className={styles.name}>
        {profile.name}
      </Heading>
      <span className={styles.roleBadge}>{profile.role}</span>
      <p className={styles.tagline}>{profile.tagline}</p>

      <div className={styles.actions}>
        <Link className="button button--primary button--md" to="/docs/intro">
          浏览知识库
        </Link>
        <Link className="button button--secondary button--md" to="/blog">
          阅读博客
        </Link>
        <Link className="button button--secondary button--md" to="/projects">
          我的项目
        </Link>
        <Link className="button button--secondary button--md" to="/friends">
          友情链接
        </Link>
      </div>

      <div className={styles.socials}>
        {profile.socials.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}>
            {item.label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className={styles.aboutGrid}>
      <div className={styles.panel}>
        <Heading as="h2" className={styles.panelTitle}>
          关于我
        </Heading>
        <div className={styles.aboutText}>
          {profile.about.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className={styles.panel}>
        <Heading as="h2" className={styles.panelTitle}>
          技术栈与方向
        </Heading>
        <div className={styles.skillGroups}>
          {profile.skillGroups.map((group) => (
            <div key={group.category} className={styles.skillGroup}>
              <div className={styles.skillCategory}>{group.category}</div>
              <div className={styles.skillTags}>
                {group.items.map((item) => (
                  <span key={item} className={styles.skillTag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section className={styles.highlights}>
      {profile.highlights.map((item) => (
        <Link key={item.title} to={item.to} className={styles.highlightCard}>
          <Heading as="h3" className={styles.highlightTitle}>
            {item.title}
          </Heading>
          <p className={styles.highlightDesc}>{item.desc}</p>
          <span className={styles.highlightAction}>{item.action}</span>
        </Link>
      ))}
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="首页"
      description={`${profile.name} 的个人主页、技术知识库与博客`}>
      <main className="container">
        <AuthorHero />
        <AboutSection />
        <HighlightsSection />
      </main>
    </Layout>
  );
}
