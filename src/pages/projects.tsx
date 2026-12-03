import React from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './simplePage.module.css';

const phases = [
  ['01', 'Knowledge Architecture', 'Define knowledge domains, metadata, entities, versions, and access rules.'],
  ['02', 'Knowledge Engineering', 'Build document ingestion, parsing, cleaning, chunking, embedding, and retrieval.'],
  ['03', 'AI Application Engineering', 'Implement RAG, citations, context assembly, and agent tool use.'],
  ['04', 'Evaluation & Optimization', 'Measure retrieval quality, answer faithfulness, latency, and cost.'],
];

export default function Projects(): JSX.Element {
  return (
    <Layout title="Projects" description="Hands-on projects for AI knowledge engineering.">
      <main className={styles.page}>
        <div className={styles.eyebrow}>BUILD · TEST · IMPROVE</div>
        <Heading as="h1">Projects & Portfolio</Heading>
        <p className={styles.lead}>Turn the learning path into practical engineering evidence.</p>
        <section className={styles.feature}>
          <div><span className={styles.number}>FLAGSHIP PROJECT</span><Heading as="h2">Enterprise AI Knowledge Assistant</Heading>
            <p>Build an end-to-end assistant that ingests organizational documents, retrieves relevant evidence, generates grounded answers, and evaluates its own quality.</p>
            <Link to="/docs/projects/overview">View project scope →</Link>
          </div>
          <div className={styles.phaseList}>{phases.map(([num, title, desc]) => <div className={styles.phase} key={num}><span>{num}</span><div><strong>{title}</strong><small>{desc}</small></div></div>)}</div>
        </section>
      </main>
    </Layout>
  );
}
