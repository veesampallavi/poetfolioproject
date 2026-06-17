import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <h1>Contact Me</h1>

          <form className="contact-form">
            <input
              type="text"
              placeholder="Enter Name"
              required
            /><br/>

            <input
              type="email"
              placeholder="Enter Email"
              required
            /><br/>

            <textarea
              rows="6"
              placeholder="Enter Message"
              required
            ></textarea><br/>

            <button type="submit">
              Send Message
            </button>
          </form>        </div>
      </section>

      <footer className="footer">
        <p>@ 2026 pallavi |Thank you</p>
      </footer>
    </>
  );
}

export default Contact;