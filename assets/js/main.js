(function () {
  "use strict";

  var body = document.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Current year in footer */
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  /* Sticky header state */
  var header = document.querySelector(".site-header");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobile navigation */
  var navToggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var mobileBreakpoint = 980;

  function setMenu(open, restoreFocus) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNav.classList.toggle("is-open", open);
    body.classList.toggle("menu-open", open);

    if (open) {
      window.setTimeout(function () {
        if (mobileNav.classList.contains("is-open")) {
          var firstLink = mobileNav.querySelector("a");
          if (firstLink) firstLink.focus();
        }
      }, 170);
    } else if (restoreFocus && navToggle) {
      navToggle.focus();
    }
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen, false);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (mobileNav.classList.contains("is-open")) setMenu(false, false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (!mobileNav.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        setMenu(false, true);
        return;
      }

      if (event.key !== "Tab") return;

      var focusable = [navToggle].concat(
        Array.prototype.slice.call(mobileNav.querySelectorAll("a, button"))
      );
      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > mobileBreakpoint && mobileNav.classList.contains("is-open")) {
        setMenu(false, false);
      }
    });
  }

  /* Scroll-triggered reveals */
  var revealNodes = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("in-view");
    });
  }

  /* Quote request form */
  var form = document.getElementById("quote-form");

  if (form) {
    var entry = document.getElementById("form-entry");
    var ready = document.getElementById("form-ready");
    var sendLink = document.getElementById("send-email-link");
    var editButton = document.getElementById("edit-request");
    var fieldNames = ["name", "company", "email", "phone", "service", "location", "date", "details"];
    var fields = fieldNames
      .map(function (fieldName) {
        return form.elements.namedItem(fieldName);
      })
      .filter(function (field) {
        return field && field.tagName;
      });
    var serviceSelect = form.elements.namedItem("service");
    var messages = {
      name: "Please enter your full name.",
      email: "Enter a valid email address, like name@company.com.",
      phone: "Enter a phone number we can reach you at.",
      service: "Please choose the service you need.",
      location: "Tell us where the job site is.",
      details: "Please add a few details about the work (at least 10 characters)."
    };

    var validateField = function (field) {
      var value = String(field.value || "").trim();
      var valid = true;

      switch (field.name) {
        case "name":
          valid = value.length >= 2;
          break;
        case "email":
          valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
          break;
        case "phone":
          valid = (value.match(/\d/g) || []).length >= 7;
          break;
        case "service":
          valid = value !== "";
          break;
        case "location":
          valid = value.length >= 2;
          break;
        case "details":
          valid = value.length >= 10;
          break;
        default:
          valid = true;
      }

      var fieldWrap = field.closest(".field");
      var errorNode = document.getElementById("err-" + field.id);

      if (fieldWrap) fieldWrap.classList.toggle("is-invalid", !valid);

      if (valid) {
        field.removeAttribute("aria-invalid");
        if (errorNode) errorNode.textContent = "";
      } else {
        field.setAttribute("aria-invalid", "true");
        if (errorNode) errorNode.textContent = messages[field.name] || "Please check this field.";
      }

      return valid;
    };

    fields.forEach(function (field) {
      var revalidate = function () {
        var fieldWrap = field.closest(".field");
        if (fieldWrap && fieldWrap.classList.contains("is-invalid")) validateField(field);
      };

      field.addEventListener("input", revalidate);
      field.addEventListener("change", revalidate);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;

      fields.forEach(function (field) {
        var valid = validateField(field);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var data = {};
      fields.forEach(function (field) {
        data[field.name] = String(field.value || "").trim();
      });

      var subject =
        "Quote request - " +
        data.service +
        " - " +
        (data.company || data.name);

      var lines = [
        "Hi SCS team,",
        "",
        "I'd like to request a quote for " + data.service.toLowerCase() + ".",
        "",
        "Name: " + data.name
      ];

      if (data.company) lines.push("Company: " + data.company);
      lines.push("Email: " + data.email);
      lines.push("Phone: " + data.phone);
      lines.push("Job site: " + data.location);
      if (data.date) lines.push("Preferred date: " + data.date);
      lines.push("", "Project details:", data.details, "", "Thank you,", data.name);

      var mailto =
        "mailto:info@scsgroup.ca?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\r\n"));

      sendLink.setAttribute("href", mailto);
      entry.hidden = true;
      ready.hidden = false;
      ready.focus({ preventScroll: true });
      ready.scrollIntoView({
        behavior: reduceMotion.matches ? "auto" : "smooth",
        block: "center"
      });
    });

    if (editButton) {
      editButton.addEventListener("click", function () {
        ready.hidden = true;
        entry.hidden = false;
        var nameField = form.elements.namedItem("name");
        if (nameField) nameField.focus();
      });
    }

    /* Pre-select a service from links such as contact.html?service=Water%20services#quote */
    var requestedService = new URLSearchParams(window.location.search).get("service");

    if (requestedService && serviceSelect && serviceSelect.tagName === "SELECT") {
      var wanted = requestedService.trim().toLowerCase();
      var matchingOption = Array.prototype.slice.call(serviceSelect.options).find(function (option) {
        return option.value.toLowerCase() === wanted;
      });

      if (matchingOption) serviceSelect.value = matchingOption.value;
    }
  }
})();
