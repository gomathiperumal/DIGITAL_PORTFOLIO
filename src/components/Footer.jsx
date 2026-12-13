export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home">
          Gomati Perumal<span>.</span>
        </a>
        <p>Designed and developed by Gomati Perumal.</p>
        <span className="footer-copyright">
          © {new Date().getFullYear()} Gomati Perumal
        </span>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          ↑
        </a>
      </div>
    </footer>
  );
}
