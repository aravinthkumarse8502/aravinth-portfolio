import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";

const colors = ["#ff5722", "#ffab23", "#fff3ac"];

export function ClickBurst() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    function burst(event) {
      if (!event.detail || event.button !== 0) return;
      const offset = Math.random() * 36;
      for (let i = 0; i < 10; i++) {
        const spark = document.createElement("span");
        spark.className = "click-spark";
        spark.setAttribute("aria-hidden", "true");
        Object.assign(spark.style, {
          left: event.clientX - 4.5 + "px",
          top: event.clientY - 1.5 + "px",
          background: colors[i % colors.length],
          rotate: offset + i * 36 + "deg",
        });
        document.body.append(spark);
        const animation = spark.animate([
          { transform: "translateX(3px)", opacity: 1 },
          { transform: `translateX(${22 + Math.random() * 17}px) scale(.2)`, opacity: 0 },
        ], { duration: 360, easing: "ease-out" });
        animation.onfinish = () => spark.remove();
      }
    }
    document.addEventListener("click", burst, true);
    return () => document.removeEventListener("click", burst, true);
  }, [reduce]);
  return null;
}
