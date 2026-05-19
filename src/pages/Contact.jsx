import { useState } from "react";
import "../styles/pages.css";

export default function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <main className="page page-enter">
      <div className="container">
        <div className="page-header">
          <p className="page-header__label">Say hello</p>
          <h1 className="page-header__title">Contact</h1>
        </div>

        <div className="contact-layout">
          <div>
            <div className="contact-info__item">
              <span className="contact-info__label">Email</span>
              <span className="contact-info__value">
                <a href="mailto:alex@example.com">gjp2qz@virginia.edu</a>
              </span>
            </div>
            <div className="contact-info__item">
              <span className="contact-info__label">Location</span>
              <span className="contact-info__value">Charlottesville, VA</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
