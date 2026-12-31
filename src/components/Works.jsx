import React from "react";
import { Heading, Reveal } from "./Shared";

function Project({ data, index, copy }) {
  return (
    <Reveal>
      <article className="grid md:grid-cols-2 items-center gap-8 md:gap-16">
        <div className="overflow-hidden">
          <img
            loading="lazy"
            className="w-full transition-transform duration-500 hover:scale-105"
            src={data.image}
            alt={copy.concept.replace("{name}", data.title)}
          />
        </div>
        <div>
          <small>
            {String(index + 1).padStart(2, "0")} / {data.stack}
          </small>
          <h3>{data.title}</h3>
          <p>{data.description}</p>
          <div className="flex gap-6 mt-6">
            {["GitHub", copy.demo].map((l) => (
              <button disabled key={l} title={copy.soon}>
                {l} ↗
              </button>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Works({ copy }) {
  return <section id="Works">
    <Heading>{copy.title}</Heading>
    {Object.entries(copy.projects).map(([id, project], index) => (
      <Project key={id} data={project} index={index} copy={copy} />
    ))}
  </section>;
}
