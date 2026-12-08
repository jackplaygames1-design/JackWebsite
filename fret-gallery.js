const gallery = document.querySelector("#fret-character-gallery");
const miscGallery = document.querySelector("#fret-misc-gallery");
const withheld = new Set([
  "Mother",
  "Frozen Missing",
  "Conductor Boss",
  "Conductor Boss — alternate phase",
  "Mr. Half — split variant",
  "Straggler",
  "Teethers",
  "Fret — first-person arms",
]);
const spoilers = new Set(["Corrupted Hurdy", "Mr. Half — split variant", "Conductor Boss", "Conductor Boss — alternate phase"]);
const misc = new Set(["Fret — damaged upper body", "Fret — damaged lower body"]);

function addCharacter(character, index) {
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  const spoilerLabel = `Reveal character spoiler ${index + 1}`;
  summary.textContent = character.spoiler ? spoilerLabel : character.name;
  details.append(summary);
  details.addEventListener("toggle", () => {
    if (character.spoiler) summary.textContent = details.open ? "Hide character spoiler" : spoilerLabel;
    if (!details.open || details.querySelector("figure")) return;
    const heading = document.createElement("h3");
    heading.textContent = character.name;
    details.append(heading);
    for (const media of character.media) {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = new URL(media.src, new URL("fret-gallery/", document.baseURI)).href;
      image.alt = `${character.name} — ${media.label}`;
      image.loading = "lazy";
      figure.append(image);
      details.append(figure);
    }
  });
  (misc.has(character.name) ? miscGallery : gallery).append(details);
}

fetch("fret-gallery/gallery.json")
  .then((response) => {
    if (!response.ok) throw new Error("Gallery unavailable");
    return response.json();
  })
  .then((characters) => {
    characters.filter(({ name }) => !withheld.has(name))
      .map((character) => ({ ...character, spoiler: spoilers.has(character.name) }))
      .forEach(addCharacter);
    const first = gallery.querySelector("details");
    if (first && !characters[0].spoiler) first.open = true;
  })
  .catch(() => {
    gallery.textContent = "The character gallery is currently unavailable.";
  });
