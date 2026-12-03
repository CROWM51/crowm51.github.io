// Edit these values. Use a local filename for the photo and full URLs for links.
const profile = {
  name: "Mian Wei (魏冕)",
  photo: "portrait.png",
  links: { GitHub: "", "Google Scholar": "" }
};
document.title = profile.name + " | Academic Homepage";
document.querySelectorAll("[data-name]").forEach(el => el.textContent = profile.name);
if (profile.photo) {
  const photo = document.querySelector("#photo");
  photo.src = profile.photo;
  photo.alt = "Portrait of " + profile.name;
}
document.querySelectorAll("[data-link]").forEach(el => {
  const url = profile.links[el.dataset.link];
  if (!url) return;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = el.textContent;
  el.replaceWith(link);
});
