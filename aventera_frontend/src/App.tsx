import "./App.css";

function App() {
  return (
    <div className="page">
      
      <div className="arc-wrap">
        <svg viewBox="0 0 220 220">
          <circle className="track" cx="110" cy="110" r="100" />
          <circle className="arc" cx="110" cy="110" r="100" />
        </svg>

        <h1 className="wordmark">aventera.</h1>
      </div>

      <p className="tagline">
        <strong>Digital portfolio management &amp; marketing</strong>, built for
        people who take their work seriously. We're putting the finishing
        touches on it.
      </p>

      <div className="status">
        <span className="dot" />
        Under construction — launching soon
      </div>

      <a
        className="reach-out"
        href="mailto:prem95mishra@gmail.com?subject=Hey%20Team%20aventera."
      >
        Reach out
      </a>

      {/* <span className="footer-note">© {new Date().getFullYear()} Aventera</span> */}
    </div>
  );
}

export default App;