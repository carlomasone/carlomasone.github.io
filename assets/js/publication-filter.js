const filters = document.querySelector(".publication-filters");
const publications = filters.closest(".publications");
const typeSelect = filters.querySelector("#publication-type");
const distinctionSelect = filters.querySelector("#publication-distinction");
const status = publications.querySelector(".publication-filter-status");
const entries = [...publications.querySelectorAll(".publication-entry[data-publication-type]")].map((entry) => ({
  row: entry.closest("li"),
  type: entry.dataset.publicationType,
  hasDistinction: entry.querySelector(".publication-award-group") !== null,
}));
const years = publications.querySelectorAll(".publication-year");
const types = [...new Set(entries.map(({ type }) => type))].sort((a, b) => a.localeCompare(b));

for (const type of types) {
  typeSelect.add(new Option(type, type));
}

filters.addEventListener("change", () => {
  const selectedType = typeSelect.value;
  const awardedOnly = distinctionSelect.value === "awarded";
  let matches = 0;
  for (const { row, type, hasDistinction } of entries) {
    const matchesType = selectedType === "" || type === selectedType;
    const matchesDistinction = !awardedOnly || hasDistinction;
    const show = matchesType && matchesDistinction;
    row.hidden = !show;
    matches += Number(show);
  }
  for (const year of years) {
    year.hidden = !year.querySelector("ol.bibliography > li:not([hidden])");
  }
  status.classList.toggle("sr-only", matches > 0);
  status.textContent = matches === 0 ? "No publications match these filters." : `${matches} matching ${matches === 1 ? "publication" : "publications"}.`;
});

filters.hidden = types.length === 0;
