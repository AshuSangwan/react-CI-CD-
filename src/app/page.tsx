export default function Home() {
  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">ReactCICD</div>
        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>
        <a href="#get-started" className="btn">Get Started demo</a>
      </nav>


      <main>
        <section className="hero">
          <h1 className="hero-title">
            Ship Faster with <br />
            <span>Automated Workflows</span>
          </h1>
          <p className="hero-subtitle">
            The ultimate platform for seamless Continuous Integration and Continuous Deployment.
            Build, test, and release your React applications with zero friction.
          </p>
          <div className="hero-buttons">
            <a href="#start" className="btn btn-primary">Start Building</a>
            <a href="#docs" className="btn btn-secondary">Read Documentation</a>
          </div>
        </section>

        <section id="features" className="features">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">Lightning Fast Builds</h3>
            <p className="feature-desc">Experience unparalleled build speeds with our optimized build infrastructure and intelligent caching.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3 className="feature-title">Secure by Default</h3>
            <p className="feature-desc">Enterprise-grade security built into every pipeline. Your code and secrets are always protected.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3 className="feature-title">Zero-Downtime Deploys</h3>
            <p className="feature-desc">Deploy your applications with absolute confidence using our automated zero-downtime deployment strategies.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
