import React from "react";
import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript } from "react-icons/si";

export function Hero({ copy }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(".bio > *, .orbit", {opacity:0,y:18,stagger:0.07,duration:.55});
    });
    return () => ctx.revert();
  }, [reduce]);
  return <section id="Home">
    <div className="wrap landing">
      <div className="orbit" aria-hidden="true">
        <img src="/profile.png" alt="" fetchPriority="high" />
        <div className="logo-ring">
          <SiReact/><SiNodedotjs/><SiMongodb/><SiJavascript/>
        </div>
      </div>
      <div className="bio">
        <div className="availability">{copy.availability}</div>
        <div className="hello">{copy.hello}</div>
        <h1>{copy.name}</h1>
        <strong>{copy.role}</strong>
        <p>{copy.intro}</p>
        <div className="buttons"><a href="#Works">{copy.view} <ArrowUpRight size={18}/></a><a href="#Contact">{copy.contact} <Mail size={17}/></a></div>
      </div>
    </div>
  </section>
}
