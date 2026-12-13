(() => {
  const root = document.documentElement;
  root.classList.remove("no-js");

  // header border on scroll
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // mobile menu
  const btn = document.querySelector(".menu-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    });
    document.querySelectorAll(".nav a").forEach((a) =>
      a.addEventListener("click", () => {
        document.body.classList.remove("menu-open");
        btn.setAttribute("aria-expanded", "false");
      })
    );
  }

  // reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  // e-mail (assembled here so the address is not in the HTML as plain text)
  const user = "aaannnooonnneee";
  const domain = "gmail.com";
  const addr = user + "@" + domain;
  document.querySelectorAll("[data-mail]").forEach((el) => {
    el.setAttribute("href", "mailto:" + addr);
  });
  document.querySelectorAll("[data-mail-text]").forEach((el) => {
    el.textContent = addr;
  });
})();

// YouTube: play in place on the real site (inside a preview frame, just open YouTube)
document.querySelectorAll("[data-yt]").forEach((a) => {
  a.addEventListener("click", (e) => {
    if (window.self !== window.top) return;
    e.preventDefault();
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.yt + "?autoplay=1&rel=0";
    f.title = a.getAttribute("aria-label") || "YouTube";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    a.replaceChildren(f);
    a.removeAttribute("href");
  });
});
