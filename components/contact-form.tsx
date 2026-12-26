"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "@/components/icons";

export function ContactForm() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = `Anvseta enquiry: ${String(data.get("interest"))}`;
    const body = [
      `Name: ${String(data.get("name"))}`,
      `Email: ${String(data.get("email"))}`,
      `Interest: ${String(data.get("interest"))}`,
      "",
      String(data.get("message")),
    ].join("\n");

    setNotice("Opening your email app with the message ready to send.");
    window.location.href = `mailto:anvseta@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-topline">
        <span>Start a conversation</span>
        <span className="form-required">* Required</span>
      </div>
      <label htmlFor="contact-name">Your name <i>*</i></label>
      <input autoComplete="name" id="contact-name" minLength={2} name="name" placeholder="How should we address you?" required />
      <label htmlFor="contact-email">Work email <i>*</i></label>
      <input autoComplete="email" id="contact-email" name="email" placeholder="you@company.com" required type="email" />
      <label htmlFor="contact-interest">I’m interested in <i>*</i></label>
      <select defaultValue="" id="contact-interest" name="interest" required>
        <option disabled value="">Choose an area</option>
        <option>IT Recruitment &amp; Talent Acquisition</option>
        <option>IT Services (proposed)</option>
        <option>Real Estate &amp; Interiors (planned)</option>
        <option>FinTech Solutions (planned)</option>
        <option>Something else</option>
      </select>
      <label htmlFor="contact-message">Your message <i>*</i></label>
      <textarea id="contact-message" minLength={10} name="message" placeholder="Tell us a little about what you need..." required rows={4} />
      <button className="button button-indigo form-submit" type="submit">
        Prepare your message <Icon className="size-4" name="arrow" />
      </button>
      <p aria-live="polite" className="form-note">
        {notice || "Your email app will open with the message ready to send. This site doesn’t store submissions."}
      </p>
    </form>
  );
}
