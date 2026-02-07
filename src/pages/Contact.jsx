import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // 1️⃣ Send message to YOU
    emailjs
      .sendForm(
        "service_obi3yjg",
        "template_j72j0a3",
        form.current,
        "v84Ayz1a0Rts_l0r0"
      )
      .then(() => {
        // 2️⃣ Auto-reply to user
        emailjs.sendForm(
          "service_obi3yjg",
          "template_k7bgbut",
          form.current,
          "v84Ayz1a0Rts_l0r0"
        );

        setIsSending(false);
        setIsSent(true);
        form.current.reset();

        // Hide success after 3 seconds
        setTimeout(() => setIsSent(false), 3000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setIsSending(false);
        alert("Message failed. Please try again.");
      });
  };

  return (
    <section className="page">
      <h2>Contact Me</h2>

      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required />
        <button type="submit" disabled={isSending}>
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </form>

      {isSent && (
        <div className="success-popup">
          <span>✔ Message Sent!</span>
        </div>
      )}
    </section>
  );
}

export default Contact;
