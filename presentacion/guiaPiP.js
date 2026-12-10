document.querySelector("#abrirAjustes").addEventListener("click", () => {
  chrome.tabs.create({ url: "brave://flags/#auto-picture-in-picture-on-window-occluded" });
});
