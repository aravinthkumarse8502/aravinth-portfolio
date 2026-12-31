import React from "react";
import {SiReact,SiNodedotjs,SiMongodb,SiJavascript,SiHtml5,SiBootstrap,SiTailwindcss,SiExpress,SiMongoose,SiTypescript,SiGit,SiPostman} from "react-icons/si";
import { Globe, Server, Github, Code2, Terminal, Database, Lock, Monitor, Bug } from "lucide-react";
import { Heading } from "./Shared";

function SkillGroup({ title, items }) {
  return <div>
    <h3>{title}</h3>
    {items.map(([Icon, label]) => (
      <div className="tech" key={label}><Icon aria-hidden="true" />{label}</div>
    ))}
  </div>;
}

export function Skills({ copy }) {
  const groups = [
    [copy.frontend, [SiHtml5,"HTML5"], [Globe,"CSS3"], [SiJavascript,"JavaScript ES6+"], [SiReact,"React.js"], [SiBootstrap,"Bootstrap"], [SiTailwindcss,"Tailwind CSS"]],
    [copy.backend, [SiNodedotjs,"Node.js"],[SiExpress,"Express.js"],[Server,"RESTful APIs"],[SiMongodb,"MongoDB"],[SiMongoose,"Mongoose"]],
    [copy.tools,[SiTypescript,copy.typescript],[SiGit,"Git"],[Github,"GitHub"],[Code2,"VS Code"],[SiPostman,"Postman"],[Terminal,"npm"]],
    [copy.concepts, [Database,"CRUD"],[SiReact,"React Hooks"],[Lock,copy.jwt],[Server,copy.api],[Monitor,copy.responsive],[Bug,copy.debug]]
  ];
  return <section id="Skills">
    <div className="wrap">
      <Heading>{copy.title}</Heading>
      <div className="skillset">
        {groups.map(([title, ...items]) => <SkillGroup key={title} title={title} items={items} />)}
      </div>
    </div>
  </section>;
}
