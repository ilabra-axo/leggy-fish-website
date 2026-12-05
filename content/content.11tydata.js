// Decides how each content file is shown, so the content files themselves
// carry words only — no layouts, no URLs.
const view = (inputPath) => {
  const p = inputPath.replace(/\\/g, "/");
  if (p.endsWith("/content/index.md")) return "home";
  if (p.endsWith("/content/portfolio/index.md")) return "portfolio";
  if (p.includes("/content/portfolio/")) return "project";
  if (p.endsWith("/content/people/index.md")) return "people";
  if (p.includes("/content/people/")) return "person";
  if (p.endsWith("/content/join.md")) return "join";
  return "page";
};

// Which top-nav item is highlighted.
const section = { home: "home", portfolio: "portfolio", project: "portfolio", people: "people", join: "join" };

export default {
  layout: "base.njk",
  eleventyComputed: {
    view: (data) => view(data.page.inputPath),
    section: (data) => section[view(data.page.inputPath)] || "",
    // People appear on the People page; they have no page of their own.
    permalink: (data) => (view(data.page.inputPath) === "person" ? false : data.permalink),
    layout: (data) => (view(data.page.inputPath) === "person" ? false : data.layout),
  },
};
