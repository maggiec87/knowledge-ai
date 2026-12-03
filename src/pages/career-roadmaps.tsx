import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './simplePage.module.css';

const roles = [
  {title: 'AI Knowledge Engineer', focus: 'Knowledge pipelines, document intelligence, retrieval, RAG, and evaluation.', start: 'Recommended starting point', skills: 'Python · Document Processing · Retrieval · RAG · Evaluation'},
  {title: 'Enterprise AI Architect', focus: 'Enterprise architecture, system integration, security, governance, and deployment.', start: 'Broader system architecture', skills: 'System Design · APIs · Security · Cloud · AI Integration'},
  {title: 'AI Knowledge Platform Architect', focus: 'Shared knowledge infrastructure, indexing, retrieval services, and platform governance.', start: 'Knowledge platform specialization', skills: 'Data Architecture · Search Infrastructure · Platform Design · Governance'},
  {title: 'AI Product / Solution Architect', focus: 'Business discovery, AI solution design, product workflows, and outcome evaluation.', start: 'Business and solution orientation', skills: 'Product Thinking · Solution Design · AI Engineering · Evaluation'},
];

export default function CareerRoadmaps(): JSX.Element {
  return (
    <Layout title="Career Roadmaps" description="Four professional directions in AI knowledge engineering.">
      <main className={styles.page}>
        <div className={styles.eyebrow}>CAREER DEVELOPMENT</div><Heading as="h1">Career Roadmaps</Heading>
        <p className={styles.lead}>Four directions. One shared capability foundation.</p>
        <div className={styles.grid}>{roles.map((role, i) => <article className={styles.card} key={role.title}><span className={styles.number}>0{i + 1}</span><Heading as="h2">{role.title}</Heading><p>{role.focus}</p><strong>{role.start}</strong><p className={styles.skills}>{role.skills}</p>{i === 0 && <Link to="/docs/career-roadmaps/overview">Read the roadmap principles →</Link>}</article>)}</div>
        <div className={styles.note}><strong>Important</strong><p>These are related but distinct career directions, not guaranteed sequential job titles. Architecture roles generally require broader system design and delivery experience.</p></div>
      </main>
    </Layout>
  );
}
