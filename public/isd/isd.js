// ISD page: the cycle diagram, the reveal of blocks as they scroll into view, and the nav's state.
// Without this script the page still reads in full: the five steps of the cycle are listed by name.

(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Blocks fade in once, when they enter the viewport.
  const blocks = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        seen.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    blocks.forEach((block) => seen.observe(block));
  } else {
    blocks.forEach((block) => block.classList.add("in"));
  }

  // The nav gets a line under it after the first scroll, and marks the section in view.
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const links = new Map([...document.querySelectorAll(".nav-links a")].map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a, id) => a.setAttribute("aria-current", String(id === entry.target.id)));
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const section = document.getElementById(id); if (section) spy.observe(section); });
  }

  // The cycle: five steps on a ring. A step can be chosen on the ring or in the list. Until someone chooses,
  // the ring moves on by itself while it is on screen.
  const widget = document.getElementById("cycle-widget");
  if (!widget) return;
  const buttons = [...widget.querySelectorAll(".cycle-steps button")];
  const nodes = [...widget.querySelectorAll(".cycle-node")];
  const arcs = [...widget.querySelectorAll(".cycle-arc")];
  const tips = [...widget.querySelectorAll(".cycle-tip")];
  const centre = widget.querySelector(".cycle-centre");
  let current = 0, timer = null, onScreen = false, chosen = false;

  const show = (index) => {
    current = (index + buttons.length) % buttons.length;
    buttons.forEach((b, i) => i === current ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    nodes.forEach((n, i) => n.classList.toggle("active", i === current));
    // The arc that leads into the step is lit. Arc 4 leads from the last step back to the first.
    const lit = (current + arcs.length - 1) % arcs.length;
    arcs.forEach((a, i) => a.classList.toggle("lit", i === lit));
    tips.forEach((t, i) => t.classList.toggle("lit", i === lit));
    centre.querySelector("b").textContent = `0${current + 1}`;
    centre.querySelector("strong").textContent = buttons[current].querySelector("strong").textContent;
    centre.querySelector("span").textContent = buttons[current].dataset.text;
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => { if (!timer && onScreen && !chosen && !reduced) timer = setInterval(() => show(current + 1), 4200); };
  const choose = (index) => { chosen = true; stop(); show(index); };

  buttons.forEach((b, i) => b.addEventListener("click", () => choose(i)));
  nodes.forEach((n, i) => n.addEventListener("click", () => choose(i)));
  widget.addEventListener("mouseenter", stop);
  widget.addEventListener("mouseleave", play);
  widget.addEventListener("focusin", stop);
  widget.addEventListener("focusout", play);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; onScreen ? play() : stop(); }, { threshold: 0.35 }).observe(widget);
  }
  show(0);
})();
