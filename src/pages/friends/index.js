import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {friends} from '@site/src/data/friends';
import styles from './styles.module.css';

function FriendCard({friend}) {
  return (
    <a
      href={friend.blog}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}>
      <div className={styles.cardHeader}>
        <Heading as="h3" className={styles.cardTitle}>
          {friend.name}
        </Heading>
        {friend.status && (
          <span className={styles.statusBadge}>{friend.status}</span>
        )}
      </div>

      <p className={styles.cardDesc}>{friend.description}</p>

      <div className={styles.cardFooter}>
        <div className={styles.tags}>
          {(friend.tags ?? []).map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
        <span className={styles.linkHint}>访问博客 ↗</span>
      </div>
    </a>
  );
}

export default function FriendsPage() {
  return (
    <Layout title="友链" description="友情链接">
      <main className="container margin-vert--lg">
        <header className={styles.header}>
          <Heading as="h1">友情链接</Heading>
        </header>

        <section className={styles.grid}>
          {friends.map((friend) => (
            <FriendCard key={friend.blog} friend={friend} />
          ))}
        </section>
      </main>
    </Layout>
  );
}
