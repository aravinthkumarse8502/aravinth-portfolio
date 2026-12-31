const fs = require("node:fs");
const assert = require("node:assert/strict");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { buildSync } = require("esbuild");

const sections = ["Header", "Hero", "Skills", "Works", "About", "Contact"];
const bundle = buildSync({
  stdin: {
    contents: sections.map(name => `export { ${name} } from "./src/components/${name}.jsx";`).join("\n"),
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, platform: "node", packages: "external",
});
const components = {};
new Function("require", "exports", "module", bundle.outputFiles[0].text)(require, {}, components);
const keys = obj => Object.entries(obj).flatMap(([key, value]) =>
  typeof value === "string" ? [key] : keys(value).map(child => key + "." + child));
const en = require("./src/locales/en.json");
for (const language of ["en", "ta"]) {
  const copy = require(`./src/locales/${language}.json`);
  assert.deepEqual(keys(copy).sort(), keys(en).sort());
  const html = sections.map(name => renderToStaticMarkup(React.createElement(
    components.exports[name], { language, copy: name === "Header" ? copy : copy[name.toLowerCase()] }
  ))).join("");
  for (const [id, label] of Object.entries(copy.nav)) {
    assert(html.includes(`id="${id}"`) && html.includes(label));
  }
  for (const file of [copy.about.resume, ...Object.values(copy.works.projects).map(p => p.image)]) {
    assert(fs.existsSync("public" + file) && html.includes(file));
    if (language === "ta") assert(/[\u0B80-\u0BFF]/.test(fs.readFileSync("public" + file, "utf8")));
  }
  assert(html.includes(copy.hero.name) && html.includes(copy.contact.submit));
  console.log(language, "passed");
}
