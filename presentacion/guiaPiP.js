document.querySelector("#abrirAjustes").addEventListener("click", () => {
  chrome.tabs.create({ url: "brave://flags/#browser-initiated-automatic-picture-in-picture" });
});
