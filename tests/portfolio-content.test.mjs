import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const dataPath = new URL("../app/portfolio-data.json", import.meta.url);
const resumePath = new URL(
  "../public/Sheikh_Mehdi_Raza_Internship_CV.pdf",
  import.meta.url,
);
const pagePath = new URL("../app/page.tsx", import.meta.url);
const layoutPath = new URL("../app/layout.tsx", import.meta.url);
const stylesPath = new URL("../app/globals.css", import.meta.url);
const themeTogglePath = new URL("../app/theme-toggle.tsx", import.meta.url);

test("portfolio content is grounded in the supplied CV", () => {
  assert.equal(existsSync(dataPath), true, "portfolio-data.json should exist");

  const data = JSON.parse(readFileSync(dataPath, "utf8"));

  assert.equal(data.profile.name, "Sheikh Muhammad Mehdi Raza");
  assert.equal(data.profile.role, "Computer Science Student · AI/ML Intern");
  assert.equal(data.profile.cgpa, "3.65 / 4.00");
  assert.equal(data.projects.length, 5);
  assert.deepEqual(
    data.projects.map((project) => project.name),
    [
      "E-Commerce Platform",
      "Reels Auto Caption Generator",
      "Social Media Application",
      "Hotel Management System",
      "AI Chatbot",
    ],
  );
  assert.equal(data.profile.github, "https://github.com/mehdi1102");
  assert.equal(data.profile.linkedin, "https://linkedin.com/in/mehdi112");
  assert.equal(existsSync(resumePath), true, "downloadable CV should exist");
});

test("home page exposes the complete accessible portfolio journey", () => {
  const page = readFileSync(pagePath, "utf8");
  const layout = readFileSync(layoutPath, "utf8");

  for (const sectionId of ["work", "about", "skills", "contact"]) {
    assert.match(page, new RegExp(`id=["']${sectionId}["']`));
  }

  assert.match(page, /aria-label=["']Primary navigation["']/);
  assert.match(page, /Sheikh_Mehdi_Raza_Internship_CV\.pdf/);
  assert.match(page, /mailto:/);
  assert.match(page, /target=["']_blank["']/);
  assert.match(page, /<details className=["']mobile-menu["']/);
  assert.match(page, /aria-label=["']Open navigation menu["']/);
  assert.match(layout, /Sheikh Muhammad Mehdi Raza/);
  assert.match(layout, /Computer Science Student/);
});

test("visual system includes keyboard and reduced-motion safeguards", () => {
  const styles = readFileSync(stylesPath, "utf8");

  assert.match(styles, /:focus-visible/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.match(styles, /--color-cobalt:/);
  assert.match(styles, /@keyframes\s+orbit/);
});

test("theme control is persisted and initialized before hydration", () => {
  const page = readFileSync(pagePath, "utf8");
  const layout = readFileSync(layoutPath, "utf8");
  const styles = readFileSync(stylesPath, "utf8");

  assert.equal(existsSync(themeTogglePath), true, "theme toggle should exist");
  const toggle = readFileSync(themeTogglePath, "utf8");

  assert.match(page, /<ThemeToggle\s*\/>/);
  assert.match(toggle, /portfolio-theme:v1/);
  assert.match(toggle, /aria-label=/);
  assert.match(layout, /prefers-color-scheme:\s*dark/);
  assert.match(layout, /portfolio-theme:v1/);
  assert.match(layout, /suppressHydrationWarning/);
  assert.match(styles, /\[data-theme=["']dark["']\]/);
  assert.match(styles, /color-scheme:\s*dark/);
});
