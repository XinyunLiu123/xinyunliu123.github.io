const filters = document.querySelector(".filters");
const buttons = Array.from(filters.querySelectorAll("button"));
const papers = Array.from(document.querySelectorAll("[data-paper-topics]"));
const announcement = document.querySelector("#paper-count");

for (const button of buttons) {
  const topic = button.dataset.topic;
  const matching = papers.filter((paper) =>
    topic === "all" || paper.dataset.paperTopics.split(" ").includes(topic)
  );
  const count = document.createElement("span");
  count.className = "filter-count";
  count.textContent = matching.length;
  count.setAttribute("aria-hidden", "true");
  button.append(count);

  button.addEventListener("click", () => {
    for (const paper of papers) {
      paper.hidden = !matching.includes(paper);
    }

    for (const filter of buttons) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }

    announcement.textContent = `Showing ${matching.length} of ${papers.length} papers.`;
  });
}
filters.hidden = false;
