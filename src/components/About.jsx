import React from "react";
import { Download } from "lucide-react";
import { Heading, Reveal } from "./Shared";

export function About({ copy }) {
  return <section id="About">
    <Reveal>
      <Heading>{copy.title}</Heading>
      <p className="max-w-3xl !text-2xl">{copy.body}</p>
      <a className="action" download href={copy.resume}>{copy.download} <Download /></a>
    </Reveal>
  </section>;
}
