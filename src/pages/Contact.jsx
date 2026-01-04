import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const SERVICE_ID = "service_kuy5wvm";
const TEMPLATE_ID = "template_4kguzgt";
const PUBLIC_KEY = "BPC__HzKlmj1_imt5";

export default function Contact() {
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

    try {
      setIsSending(true);

      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      setStatus({ type: "success", msg: "Message sent successfully! " });
      formRef.current?.reset();
    } catch (err) {
      console.error("EmailJS error:", err);

      setStatus({
        type: "error",
        msg:
          err?.text ||
          "Failed to send message. Fix EmailJS Gmail permissions (scopes) and try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="contact">
      <div className="contact__inner">
        <h2 className="contact__title">Contact</h2>
        <p className="contact__subtitle">
          Send a message and I’ll get back to you as soon as possible.
        </p>

        <div className="contactFormWrapper">
          <div className="contactCard">
            <div className="contactCard__title">Send a message</div>

            <form ref={formRef} className="contactForm" onSubmit={onSubmit}>
              <div className="field">
                <label>Name</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="field">
                <label>Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="field">
                <label>Phone Number</label>
                <input name="phone" type="tel" placeholder="Optional" />
              </div>

              <div className="field">
                <label>Reason for Contact</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="What would you like to connect about?"
                  required
                />
              </div>

              <button className="contactBtn" type="submit" disabled={isSending}>
                {isSending ? "Sending..." : "Submit"}
              </button>

              {status.msg && (
                <div className={`formStatus ${status.type}`}>{status.msg}</div>
              )}
            </form>
          </div>
        </div>

        <div className="contactFooter">
          You can also reach me at{" "}
          <a href="mailto:deekshitha.aluka03@gmail.com">
            deekshitha.aluka03@gmail.com
          </a>{" "}
          or <a href="tel:+14808591234">+1 (480) 859-1234</a>.
        </div>
      </div>
    </div>
  );
}
