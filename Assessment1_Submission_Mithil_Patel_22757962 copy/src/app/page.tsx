import Link from "next/link";
export default function Home(){return <div className="page">
  <section className="hero">
    <div className="hero-card hero-copy"><span className="eyebrow">Teacher-facing classroom builder</span><h1>Build phoneme activities that are clear, playable and portable.</h1><p>Create a phoneme-based Wordle or Word Search, preview it immediately, then download one standalone HTML file that opens in a normal browser.</p><div className="hero-actions"><Link className="btn" href="/wordle">Build Wordle</Link><Link className="btn secondary" href="/word-search">Build Word Search</Link></div></div>
    <div className="hero-card hero-visual" aria-label="Example phoneme symbols"><div className="phoneme-orbit"><span>/θ/</span><span>/ɪ/</span><span>/n/</span><span>/tʃ/</span><span>/æ/</span><span>/ŋ/</span></div><p className="hint">Each phoneme is treated as one game unit, matching the supplied HCE corpus.</p></div>
  </section>
  <section className="section"><span className="kicker">Assessment 1 scope</span><h2>A focused frontend workflow</h2><div className="feature-grid">
    <article className="card"><h3>1. Configure</h3><p>Choose the activity, phoneme content, hints and difficulty without needing a database.</p></article>
    <article className="card"><h3>2. Preview</h3><p>See the classroom activity before exporting, with keyboard-accessible controls and readable feedback.</p></article>
    <article className="card"><h3>3. Generate</h3><p>Download a single self-contained HTML file for offline use in a normal web browser.</p></article>
  </div></section>
</div>}
