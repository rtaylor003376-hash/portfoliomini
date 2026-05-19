import "../styles/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          HELLOOOOOOOOo This is Ryans mini Project!
        </p>
      </div>
    </footer>
  );
}
