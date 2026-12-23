// Clean view (F8): nothing but the world. Panels, health bars, rings, names and see-through figures all step aside.
  gwOn("clean", {
    install() {
      const css = document.createElement("style");
      css.textContent = "#markers{transition:opacity .25s ease}body.cvClean #markers{opacity:0}";
      document.head.append(css);
    },
    frame(app) {
      const clean = !!app.hide && !document.body.classList.contains("frOn");
      if (clean === app.cvClean) return;
      app.cvClean = clean, document.body.classList.toggle("cvClean", clean);
      if (!document.body.classList.contains("frOn")) clGhostPaint.visible = !clean;
    },
  });
