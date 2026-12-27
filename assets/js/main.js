(() => {
  const config = window.PERFECT_MOVERS;
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      navigation.classList.toggle("is-open", !expanded);
    });
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });
  }

  document.querySelectorAll("[data-phone]").forEach((link) => {
    link.href = `tel:${config.phoneLink}`;
    if (link.hasAttribute("data-phone-label")) link.textContent = config.phoneDisplay;
  });
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = config.whatsappLink;
  });
  document.querySelectorAll("[data-address]").forEach((node) => {
    node.textContent = config.address;
  });
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const breadcrumb = document.querySelector(".breadcrumbs");
  if (breadcrumb) {
    const items = [...breadcrumb.querySelectorAll("a")].map((link) => ({
      "@type": "ListItem",
      position: 0,
      name: link.textContent.trim(),
      item: link.href
    }));
    const currentName = breadcrumb.textContent.split("/").at(-1)?.trim();
    const canonical = document.querySelector("link[rel='canonical']")?.href;
    if (currentName && canonical) {
      items.push({ "@type": "ListItem", position: items.length + 1, name: currentName, item: canonical });
      items.forEach((item, index) => { item.position = index + 1; });
      const schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items });
      document.head.append(schema);
    }
  }

  const form = document.querySelector("#quote-form");
  if (form) {
    const status = form.querySelector("[role='status']");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.textContent = "";
      if (!form.reportValidity()) return;
      if (!config.formEndpoint) {
        status.textContent = "Your enquiry has not been sent. Online form submissions are not enabled yet. Please call or WhatsApp us using the contact links above.";
        status.className = "form-status form-status--notice";
        return;
      }

      const submitButton = form.querySelector("button[type='submit']");
      submitButton.disabled = true;
      status.textContent = "Sending your enquiry...";
      try {
        const response = await fetch(config.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form)))
        });
        if (!response.ok) throw new Error("The enquiry could not be sent.");
        form.reset();
        status.textContent = "Thank you. Your enquiry has been sent.";
        status.className = "form-status form-status--success";
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "quote_form_submit" });
      } catch {
        status.textContent = "We could not send your enquiry. Please call or WhatsApp us instead.";
        status.className = "form-status form-status--error";
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  document.querySelectorAll("[data-conversion]").forEach((link) => {
    link.addEventListener("click", () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "conversion_click", conversion_type: link.dataset.conversion });
    });
  });
})();