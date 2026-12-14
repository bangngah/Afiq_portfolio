import React, { useState } from 'react';

const web3formsAccessKey = '363f2889-c9c3-4e60-9e6c-7d48c1d4ebd1';
const emailPattern = /^[\w.!#$%&'*+\/=?^`{|}~-]+@[\w-]+(?:\.[\w-]+)+$/;
const phonePattern = /^\+?[\d(). -]+$/;

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');

  async function sendMessage(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get('name').trim();
    const contact = fields.get('contact').trim();
    const message = fields.get('message').trim();
    const isEmail = emailPattern.test(contact);
    const isPhone =
      phonePattern.test(contact) && /^\d{7,15}$/.test(contact.replace(/\D/g, ''));

    if (!name || !contact || !message) {
      setFeedback('Enter your name, email or phone number, and message.');
      return;
    }
    if (!isEmail && !isPhone) {
      setFeedback('Enter a valid email address or phone number.');
      return;
    }

    setSending(true);
    setFeedback('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3formsAccessKey,
          subject: 'New portfolio contact message',
          name,
          ...(isEmail ? { email: contact } : { phone: contact }),
          message,
          botcheck: fields.has('botcheck'),
        }),
      });
      const result = await response.json();
      if (response.ok && result.success === true) {
        form.reset();
        setFeedback('Message sent. Thanks for reaching out!');
      } else {
        setFeedback('Your message could not be sent. Please try again.');
      }
    } catch {
      setFeedback('Your message could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="portfolio-section" tabIndex={-1}>
      <h2>
        Contact Me<span className="coral">.</span>
      </h2>
      <p className="section-intro">
        Got a project waiting to be realized? Let's collaborate and make it happen!
      </p>
      <form className="contact-form" onSubmit={sendMessage}>
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
        <div className="contact-details">
          <input
            name="name"
            aria-label="Your name"
            placeholder="Your Name *"
            autoComplete="name"
            maxLength={100}
            required
            readOnly={sending}
          />
          <input
            name="contact"
            aria-label="Email or phone number"
            placeholder="Email / Phone *"
            maxLength={254}
            required
            readOnly={sending}
          />
        </div>
        <textarea
          name="message"
          aria-label="Message"
          placeholder="Message *"
          maxLength={3000}
          required
          readOnly={sending}
        />
        <div className="contact-actions">
          <p role="status">{feedback}</p>
          <button type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send'} <span aria-hidden="true">➤</span>
          </button>
        </div>
      </form>
    </section>
  );
}
