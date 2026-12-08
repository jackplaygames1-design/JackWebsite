const gallery = document.querySelector("#fret-character-gallery");
const miscGallery = document.querySelector("#fret-misc-gallery");
const withheld = new Set([
  "Mr. Half — split variant",
  "Mother",
  "Conductor Boss — alternate phase",
  "Straggler",
  "Fret — first-person arms",
]);
const misc = new Set(["Fret — damaged upper body", "Fret — damaged lower body", "Hurdy Gurdy bobblehead"]);

const viewer = document.querySelector("#fret-viewer");
const viewerImage = viewer.querySelector("img");
const arrows = [...viewer.querySelectorAll("[data-step]")];
let activeCharacter;
let activeIndex = 0;

function mediaTitle(media) {
  if (media.label === "Model" || media.label === "Model study") return "Character model";
  if (media.label === "Deform skeleton") return "Rig · Deform skeleton";
  return media.label;
}

function showImage(index) {
  const { name, media } = activeCharacter;
  activeIndex = (index + media.length) % media.length;
  const item = media[activeIndex];
  viewerImage.src = "fret-gallery/" + item.src;
  viewerImage.alt = `${name} — ${mediaTitle(item)}`;
  viewer.querySelector("figcaption").textContent = mediaTitle(item);
  viewer.querySelector("#fret-viewer-count").textContent = `${activeIndex + 1} / ${media.length}`;
  arrows.forEach((arrow) => { arrow.disabled = media.length < 2; });
}

arrows.forEach((arrow) => arrow.addEventListener("click", () => showImage(activeIndex + Number(arrow.dataset.step))));
viewer.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showImage(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
});
viewer.addEventListener("close", () => viewerImage.removeAttribute("src"));

function addCharacter(character) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "fret-gallery-card";
  const preview = document.createElement("span");
  preview.className = "fret-gallery-preview";
  if (character.spoiler) {
    preview.textContent = "Spoiler";
  } else {
    const image = document.createElement("img");
    image.src = "fret-gallery/" + character.media[0].src;
    image.alt = "";
    image.loading = "lazy";
    preview.append(image);
  }
  const title = document.createElement("strong");
  title.textContent = character.spoiler ? "Reveal character" : character.name;
  const count = document.createElement("small");
  count.textContent = `${character.media.length} ${character.media.length === 1 ? "view" : "views"}`;
  card.append(preview, title, count);
  card.addEventListener("click", () => {
    activeCharacter = character;
    viewer.querySelector("h2").textContent = character.name;
    showImage(0);
    viewer.showModal();
  });
  (misc.has(character.name) ? miscGallery : gallery).append(card);
}

fetch("fret-gallery/gallery-refresh.json?v=20261208-preview-repair")
  .then((response) => {
    if (!response.ok) throw new Error("Gallery unavailable");
    return response.json();
  })
  .then((characters) => {
    characters.filter(({ name, media }) => !withheld.has(name) && media.length)
      .forEach(addCharacter);
  })
  .catch(() => {
    gallery.textContent = "The character gallery is currently unavailable.";
  });
