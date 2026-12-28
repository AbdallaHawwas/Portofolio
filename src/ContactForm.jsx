import { useState } from "react";
import emailjs from "@emailjs/browser";
import { templateParams } from "./contact.js";

const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const configured = Boolean(service && template && publicKey);

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const sending = status === "sending";

  async function submit(event) {
    event.preventDefault();
    if (!configured || sending) return;
    const form = event.currentTarget;
    const params = templateParams(new FormData(form));
    if (!params) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(service, template, params, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} onInput={() => setStatus("")} aria-label="Send a message">
      <label>Your name
        <input name="name" autoComplete="name" dir="auto" required maxLength={100} disabled={sending} />
      </label>
      <label>Email address
        <input name="email" type="email" autoComplete="email" required maxLength={254} disabled={sending} />
      </label>
      <label>Message
        <textarea name="message" rows={5} dir="auto" required maxLength={4000} disabled={sending} />
      </label>
      <button className="button accent" type="submit" disabled={!configured || sending}>
        {sending ? "Sending…" : "Send message"}
      </button>
      <p role="status">
        {!configured && "The email form is unavailable here. You can reach me on LinkedIn or WhatsApp."}
        {status === "invalid" && "Please enter your name, email address and a message."}
        {status === "sent" && "Thanks! Your message was sent."}
        {status === "failed" && "Your message couldn’t be sent. Please try again or reach me on LinkedIn or WhatsApp."}
      </p>
    </form>
  );
}
