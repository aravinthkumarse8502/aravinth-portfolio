import React from "react";
import { useState } from "react";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Heading } from "./Shared";

const email = "vjaravinth2002@gmail.com";

export function Contact({ copy }) {
  const [ready, set] = useState(false);
  function send(e) {
    e.preventDefault();
    const {
      name,
      email: reply,
      message,
    } = Object.fromEntries(new FormData(e.target));
    set(true);
    location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(copy.subject.replace("{name}", () => name)) +
      "&body=" +
      encodeURIComponent(message + "\n\n" + name + "\n" + reply);
  }
  return (
    <section id="Contact" className="grid md:grid-cols-2 gap-12">
      <div>
        <Heading>{copy.title}</Heading>
        <div className="flex gap-5 items-center flex-wrap">
          <a aria-label="Github" href="https://github.com/aravinthkumarse8502">
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/aravinthkumarse8502"
            aria-label={copy.linkedin}
            title={copy.linkedin}
          >
            <Linkedin />
          </a>
          <a className="flex gap-2" href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
        </div>
      </div>
      <form onSubmit={send}>
        {["name", "email", "message"].map((field) => (
          <label key={field}>
            {copy[field]}
            {field === "message" ? (
              <textarea required name="message" rows="4" />
            ) : (
              <input
                required
                type={field === "email" ? "email" : "text"}
                name={field}
              />
            )}
          </label>
        ))}
        <button className="action">
          {copy.submit} <ArrowUpRight />
        </button>
        {ready && (
          <p role="status">{copy.ready.replace("{email}", email)}</p>
        )}
      </form>
    </section>
  );
}
