// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Integration Lab Tabs (Python / Java / GitHub Pages)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach((panel) => panel.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const activePanel = document.getElementById(`tab-${target}`);
    if (activePanel) activePanel.classList.add("active");
  });
});

// Interactive YAML Line-by-Line Explorer
const yamlBlocks = document.querySelectorAll(".y-block");
const explainItems = document.querySelectorAll(".explain-item");

function activateYamlSection(section) {
  yamlBlocks.forEach((block) => {
    block.classList.toggle("active", block.dataset.section === section);
  });
  explainItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.section === section);
  });
}

yamlBlocks.forEach((block) => {
  block.addEventListener("click", () => activateYamlSection(block.dataset.section));
});

explainItems.forEach((item) => {
  item.addEventListener("click", () => activateYamlSection(item.dataset.section));
});

// Copy-to-Clipboard buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetId = btn.dataset.copy;
    const el = document.getElementById(targetId);
    if (!el) return;

    const text = el.innerText.trim();
    const originalLabel = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied!";
    } catch {
      btn.textContent = "Select & Copy";
    }
    setTimeout(() => {
      btn.textContent = originalLabel;
    }, 1600);
  });
});

// Keyword Cheat Sheet Live Filter
const keywordFilter = document.getElementById("keywordFilter");
const keywordRows = document.querySelectorAll("#keywordsGrid .kw-row");

if (keywordFilter) {
  keywordFilter.addEventListener("input", () => {
    const query = keywordFilter.value.trim().toLowerCase();
    keywordRows.forEach((row) => {
      const match = row.textContent.toLowerCase().includes(query);
      row.classList.toggle("hidden", !match);
    });
  });
}
