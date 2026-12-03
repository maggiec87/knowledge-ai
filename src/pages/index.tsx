import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const capabilities = [
  {number: '01', title: 'Knowledge Architecture', description: 'Model, structure, govern, and maintain organizational knowledge.', href: '/docs/knowledge-arch/overview', topics: 'Information Architecture · Metadata · Taxonomy · Ontology'},
  {number: '02', title: 'Knowledge Engineering', description: 'Transform documents and unstructured data into AI-ready knowledge.', href: '/docs/knowledge-eng/overview', topics: 'Parsing · Chunking · Embeddings · Retrieval'},
  {number: '03', title: 'AI Application Engineering', description: 'Build reliable AI applications powered by LLMs, RAG, and agents.', href: '/docs/ai-application/overview', topics: 'LLM APIs · RAG · Context Engineering · Agents'},
  {number: '04', title: 'Evaluation & Optimization', description: 'Measure quality, diagnose failures, and continuously improve AI systems.', href: '/docs/evaluation-optimization/overview', topics: 'Retrieval Metrics · RAG Evaluation · Observability'},
];

const careers = [
  ['AI Knowledge Engineer', 'Build knowledge pipelines, retrieval systems, and RAG applications.'],
  ['Enterprise AI Architect', 'Design enterprise-wide AI architectures and integrations.'],
  ['AI Knowledge Platform Architect', 'Design scalable knowledge, indexing, and retrieval platforms.'],
  ['AI Product / Solution Architect', 'Translate business needs into practical AI products and solutions.'],
];

function CapabilityCard({item}: {item: typeof capabilities[number]}) {
  return (
    <Link className={styles.capabilityCard} to={item.href}>
      <span className={styles.cardNumber}>{item.number}</span>
      <Heading as="h3">{item.title}</Heading>
      <p>{item.description}</p>
      <span className={styles.topics}>{item.topics}</span>
      <span className={styles.cardLink}>Explore learning path <span aria-hidden="true">→</span></span>
    </Link>
  );
}

export default function Home(): JSX.Element {
  return (
    <Layout title="AI Knowledge Engineering Lab" description="A learning and engineering roadmap from knowledge architecture to enterprise AI systems.">
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>LEARN · ENGINEER · EVALUATE</div>
            <Heading as="h1">AI Knowledge<br /><span>Engineering Lab</span></Heading>
            <p className={styles.heroLead}>From Knowledge Architecture to Enterprise AI Systems</p>
            <div className={styles.heroActions}>
              <Link className="button button--primary button--lg" to="/docs/intro">Start Learning</Link>
              <Link className="button button--outline button--secondary button--lg" to="/projects">Explore Projects</Link>
            </div>
            <div className={styles.heroMeta}>
              <span>FOUR CAPABILITY LAYERS</span><span className={styles.metaDivider} />
              <span>FOUR CAREER PATHS</span><span className={styles.metaDivider} />
              <span>ONE FLAGSHIP PROJECT</span>
            </div>
          </div>
          <div className={styles.heroOrb} aria-hidden="true">
            <div className={styles.orbRing} /><div className={styles.orbCore}>KNOWLEDGE<br />→ AI</div>
            <span className={styles.orbNodeOne}>DATA</span><span className={styles.orbNodeTwo}>RAG</span><span className={styles.orbNodeThree}>AGENT</span>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}><div><div className={styles.eyebrow}>THE LEARNING FRAMEWORK</div><Heading as="h2">Build Four Layers of Capability</Heading><p>Move from organizing knowledge to engineering it, building AI systems, and continuously improving their quality.</p></div><Link to="/docs/intro" className={styles.textLink}>View learning map →</Link></div>
          <div className={styles.capabilityGrid}>{capabilities.map((item) => <CapabilityCard key={item.number} item={item} />)}</div>
        </section>

        <section className={styles.careerSection}>
          <div className={styles.sectionHeading}><div><div className={styles.eyebrow}>CAREER DEVELOPMENT</div><Heading as="h2">Explore Four Career Directions</Heading><p>Start with AI Knowledge Engineering and gradually expand into enterprise architecture, platform architecture, and solution design.</p></div><Link to="/career-roadmaps" className={styles.textLink}>Explore career paths →</Link></div>
          <div className={styles.careerGrid}>{careers.map(([title, description], index) => <div className={styles.careerCard} key={title}><span className={styles.careerIndex}>0{index + 1}</span><Heading as="h3">{title}</Heading><p>{description}</p></div>)}</div>
        </section>

        <section className={styles.projectSection}>
          <div className={styles.projectCopy}>
            <div className={styles.eyebrow}>FLAGSHIP PROJECT</div><Heading as="h2">Enterprise AI Knowledge Assistant</Heading>
            <p>A hands-on project that connects all four capability layers: knowledge modeling, document ingestion, hybrid retrieval, grounded AI answers, and systematic evaluation.</p>
            <Link className="button button--primary" to="/projects">View Project Roadmap</Link>
          </div>
          <div className={styles.projectVisual} aria-label="Project architecture">
            <div className={styles.pipelineNode}>Documents</div><div className={styles.pipelineArrow}>↓</div>
            <div className={styles.pipelineNode}>Knowledge Pipeline</div><div className={styles.pipelineArrow}>↓</div>
            <div className={styles.pipelineNode}>Hybrid Retrieval + LLM</div><div className={styles.pipelineArrow}>↓</div>
            <div className={styles.pipelineNode}>Grounded Answers + Evaluation</div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

