"use client";

import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { createContact } from "@/lib/api";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await createContact({ name, email, phone, message });
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title="Contact MEGTRACK"
        lead="Talk to us about a shipment from India, a quote or a partnership."
      />

      <Section>
        <div className="split">
          {/* Left: content + form */}
          <div>
            {sent ? (
              <div className="ok-box">
                <h3>Message sent</h3>
                <p style={{ margin: 0 }}>
                  Our team will reply within 1 business day.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="card">
                <div className="fs">
                  <div className="f2">
                    <label>
                      Your name
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label>
                      Email
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                  </div>

                  <label>
                    Phone or WhatsApp
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>

                  <label>
                    How can we help?
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>

                  {error && (
                    <p className="err" style={{ display: "block" }}>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-red"
                    style={{ justifySelf: "start" }}
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: sticky contact card */}
          <aside className="qcard">
            <h3>Talk to us</h3>
            <p>
              Prefer to speak with someone? Reach our team directly — we reply
              within 1 business day.
            </p>

            <hr />

            <p style={{ margin: "0 0 6px" }}>
              <b>Email</b>
            </p>
            <p style={{ margin: "0 0 18px" }}>
              <a href="mailto:hello@megtrack.com.au" className="sm">
                hello@megtrack.com.au
              </a>
            </p>

            <p style={{ margin: "0 0 6px" }}>
              <b>WhatsApp</b>
            </p>
            <p style={{ margin: "0 0 18px" }}>Available via the form</p>

            <a className="btn btn-red" href="#/quote">
              Get a quote
            </a>
          </aside>
        </div>
      </Section>
    </>
  );
}
