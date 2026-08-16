(() => {
  "use strict";

  const data = window.checklistData;
  let activeService = "routine";

  const statusText = {
    included: "✓ Included",
    addon: "+ Add-on",
    excluded: "× Not included"
  };

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function statusPill(status, service) {
    const mobileClass = service === activeService ? " mobile-active" : "";
    return `<span class="status ${status}${mobileClass}" data-service="${service}">${statusText[status]}</span>`;
  }

  function renderServiceCards() {
    document.querySelector("#service-cards").innerHTML = data.services.map((service) => `
      <article class="service-card${service.key === "deep" ? " featured" : ""}">
        <p class="eyebrow">${escapeHTML(service.eyebrow)}</p>
        <h3>${escapeHTML(service.name)}</h3>
        <p>${escapeHTML(service.description)}</p>
        <p class="label">Included</p>
        <p>${escapeHTML(service.included)}</p>
        <p class="label">Not included</p>
        <p>${escapeHTML(service.notIncluded)}</p>
      </article>
    `).join("");
  }

  function renderTabs() {
    const tabs = document.querySelector("#service-tabs");
    tabs.innerHTML = data.services.map((service) => `
      <button
        class="service-tab"
        type="button"
        role="tab"
        aria-selected="${service.key === activeService}"
        data-service="${service.key}"
      >${escapeHTML(service.short)}</button>
    `).join("");

    tabs.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        activeService = button.dataset.service;
        renderTabs();
        renderTaskGroups();
      });
    });

    const selected = data.services.find((service) => service.key === activeService);
    document.querySelector("#mobile-service-description").textContent = selected.description;
  }

  function renderTaskGroups() {
    document.querySelector("#task-groups").innerHTML = data.groups.map((group) => `
      <article class="task-group">
        <h3>${escapeHTML(group.area)}</h3>
        <div class="task-row header" aria-hidden="true">
          <span>Task</span>
          <span>Routine</span>
          <span>Deep</span>
          <span>Move-In / Out</span>
          <span>Notes</span>
        </div>
        ${group.tasks.map((row) => `
          <div class="task-row">
            <div class="task-name">${escapeHTML(row.task)}</div>
            ${statusPill(row.routine, "routine")}
            ${statusPill(row.deep, "deep")}
            ${statusPill(row.move, "move")}
            <div class="task-note">${escapeHTML(row.note || "")}</div>
          </div>
        `).join("")}
      </article>
    `).join("");
  }

  function renderList(selector, items) {
    document.querySelector(selector).innerHTML = items
      .map((item) => `<li>${escapeHTML(item)}</li>`)
      .join("");
  }

  function renderRules() {
    document.querySelector("#rules").innerHTML = data.rules.map(([title, detail]) => `
      <article class="rule-card">
        <div class="icon-box" aria-hidden="true">!</div>
        <h3>${escapeHTML(title)}</h3>
        <p>${escapeHTML(detail)}</p>
      </article>
    `).join("");
  }

  function scoreDetails(score) {
    if (score <= 2) return ["Light", "Routine Clean", "Recently cleaned or lightly used. Routine service usually fits.", "low"];
    if (score <= 4) return ["Maintained", "Routine Clean", "Maintained condition with no heavy buildup. Routine service usually fits.", "low"];
    if (score === 5) return ["Moderate buildup", "Deep Clean may fit", "Request photos or ask a few condition questions before confirming the package.", "medium"];
    if (score <= 7) return ["Heavy buildup", "Custom review recommended", "Request photos before booking and confirm whether extra scope or service time is needed.", "high"];
    return ["Specialist zone", "Specialist or custom scope", "The condition may be outside a normal residential clean. Review safety, biohazard, hoarding, pest, waste, and restoration limits.", "extreme"];
  }

  function updateScore() {
    const slider = document.querySelector("#condition-score");
    const score = Number(slider.value);
    const [label, choice, detail, level] = scoreDetails(score);
    document.querySelector("#score-heading").textContent = score;
    document.querySelector("#score-output").innerHTML = `${score}<span>/10</span>`;
    document.querySelector("#score-result").innerHTML = `
      <span>${escapeHTML(label)}</span>
      <strong>${escapeHTML(choice)}</strong>
      <p>${escapeHTML(detail)}</p>
    `;
    const card = slider.closest(".score-card");
    card.classList.toggle("high", level === "high");
    card.classList.toggle("extreme", level === "extreme");
  }

  function init() {
    renderServiceCards();
    renderTabs();
    renderTaskGroups();
    renderList("#before-arrival", data.beforeArrival);
    renderList("#add-ons", data.addOns);
    renderList("#exclusions", data.exclusions);
    renderRules();
    updateScore();

    document.querySelector("#condition-score").addEventListener("input", updateScore);
    document.querySelector("#print-checklist").addEventListener("click", () => window.print());
  }

  document.addEventListener("DOMContentLoaded", init);
})();
