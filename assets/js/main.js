(function () {
  "use strict";

  var root = document.documentElement;

  // Footer year
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Light / dark theme toggle (remembers the choice)
  var toggle = document.querySelector(".theme-toggle");
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.dataset.theme || (systemDark.matches ? "dark" : "light");
  }

  function updateToggleLabel() {
    if (!toggle) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " theme";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        // Storage can be unavailable (private mode); the theme still applies for this visit.
      }
      updateToggleLabel();
    });
    updateToggleLabel();
  }

  // Build the email link at runtime so simple bots cannot read the address from the page source
  document.querySelectorAll(".js-email").forEach(function (link) {
    var address = link.dataset.user + "@" + link.dataset.domain;
    link.href = "mailto:" + address;
    link.title = address;
    if (link.classList.contains("js-email-text")) link.textContent = address;
  });

  // Collapse "More in this area" lists on small screens
  if (window.matchMedia("(max-width: 760px)").matches) {
    document.querySelectorAll("details.more").forEach(function (d) {
      d.removeAttribute("open");
    });
  }

  // Floating back-to-top button
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle("is-shown", window.scrollY > 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Highlight the current category in the sticky category bar
  var navLinks = {};
  var nav = document.querySelector(".project-nav");
  document.querySelectorAll(".project-nav a").forEach(function (a) {
    navLinks[a.getAttribute("href").slice(1)] = a;
  });
  var groups = document.querySelectorAll(".project-group");
  if ("IntersectionObserver" in window && groups.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Object.keys(navLinks).forEach(function (id) {
            navLinks[id].classList.toggle("is-active", id === entry.target.id);
            if (id === entry.target.id) {
              navLinks[id].setAttribute("aria-current", "true");
            } else {
              navLinks[id].removeAttribute("aria-current");
            }
          });
          var active = navLinks[entry.target.id];
          if (nav && active) {
            nav.scrollTo({ left: active.offsetLeft - 16, behavior: "smooth" });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    groups.forEach(function (g) {
      spy.observe(g);
    });
  }

  // Fade sections in as they scroll into view
  var revealTargets = document.querySelectorAll(
    ".featured-link, .project-group .card, .more, .stats li, .skills-list > div, .quote, .oss-card, .role"
  );
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
    observer.observe(el);
  });
})();
