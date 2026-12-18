export const projects = [
  {
    id: "riboloop",
    title: "RiboLoop",
    subtitle: "Parameter-efficient, interpretable RNA foundation models",
    description:
      "RiboLoop is a family of RNA foundation models: one network, run in loops. With 157 million parameters, RiboLoop-Beta ranks mutation effects better than every larger model we tested, up to 40 billion parameters. Single features inside it mark known biology.",
    href: "/riboloop/",
    image: "/assets/projects/riboloop.webp",
    imageAlt: "RiboLoop's key picture: ink drawings of RNA on paper, with one strand that curls into two loops",
    // Research area id from researchAreas.js; the project is also listed under that area.
    area: "science",
    // Platform id from platforms.js; the project is listed under that platform.
    platform: "isd"
  },
  {
    id: "worldleak",
    title: "WorldLeak & WorldRepair",
    subtitle: "Behavioral requirements for LLM unlearning: indistinguishability and admissibility",
    description:
      "An unlearned model can stop stating the protected information and still reveal it through which other answers it prefers. We require its behavior to be indistinguishable between worlds that differ only in that information, and measure this against a shared admissible region of response distributions that rules out leakage, blanket refusal and degenerate output. Bounding WorldLeak certifies (ε, δ)-indistinguishability without a retrained reference model; WorldRepair moves the model toward the closest distribution within that bound under a retain constraint. On TOFU, MUSE News and WMDP it matches strong baselines on native metrics with the lowest WorldLeak and cross-world distinguishability (ICLR 2027).",
    href: "https://github.com/crayonball/worldleak-code",
    // Text of the card's link; the default is "Project page".
    linkLabel: "Code",
    image: "/assets/projects/worldleak.svg",
    imageAlt: "A behavior simplex with a hatched admissible region; two worlds are projected into the same part of it",
    area: "large-models",
    // No platform: listed under Other projects.
    platform: ""
  }
];
