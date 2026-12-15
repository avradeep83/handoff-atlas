import { cases, assess } from "./evidence.js";

const select = document.querySelector("#scenario");
const evidence = document.querySelector("#evidence");
const make = (tag, value) => Object.assign(document.createElement(tag), { textContent: value });

for (const [index, record] of cases.entries()) {
  select.add(new Option(record.name, index));
}

function render() {
  const record = cases[Number(select.value)];
  const status = make("p", assess(record));
  status.className = "status";
  evidence.replaceChildren(...record.controls.map(([id, name, owner, state, detail]) => {
    const card = document.createElement("article");
    const marker = make("p", state + " · " + id);
    marker.className = state === "Missing" ? "status hold" : "status";
    card.append(marker, make("h3", name), make("p", detail), make("p", "Owner · " + owner));
    return card;
  }));
  select.previousElementSibling.textContent = "Fictional service · " + status.textContent;
}
select.addEventListener("change", render);
render();

const status = document.querySelector("#assistant-status");
try {
  const { boot } = await import("./runtime/index.js");
  const siteBase = new URL("./", import.meta.url);
  await boot("#agent-app", {
    originUrl: siteBase.href,
    sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href
  });
  status.textContent = "Set your provider and key in AI model settings.";
} catch (error) {
  status.textContent = "The assistant could not load. You can still review the sample transitions above.";
  console.error(error);
}
