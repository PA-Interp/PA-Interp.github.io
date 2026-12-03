// A platform sits above projects: several projects belong to one platform (see `platform` in projects.js).
// Its page and its brand files are static files under public/<id>/.
export const platforms = [
  {
    id: "isd",
    title: "ISD",
    name: "Interpretability for Scientific Discovery",
    tagline: "Understand AI. Discover Science. Advance Intelligence.",
    description: "The lab's platform for interpretability in science.",
    href: "/isd/",
    // The banner's picture (as <art>-<width>.webp) and the folder with the wordmark, name and tagline as SVG.
    art: "/isd/art/lens",
    marks: "/isd/marks",
    // Research area id from researchAreas.js; the platform is also listed under that area.
    area: "science"
  }
];
