(() => {
  const trigger = document.querySelector('header nav a[href="https://stopkrwotokom-system.pl/"]');
  if (!trigger) return;

  let dialog = document.getElementById("sks-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "sks-nav-dialog";
    dialog.id = "sks-dialog";
    dialog.setAttribute("aria-labelledby", "sks-dialog-title");
    dialog.innerHTML = `
      <form method="dialog"><button class="sks-nav-dialog__close" type="submit" aria-label="Zamknij okno">×</button></form>
      <img class="sks-nav-dialog__logo" src="https://stopkrwotokom-system.pl/assets/images/logo-stop-krwotokom-system-20261130.webp" alt="" width="1200" height="600" />
      <h2 id="sks-dialog-title">STOP KRWOTOKOM SYSTEM</h2>
      <p>Polski system kontroli krwotoków H-CORE EDU. Poznaj program, szkolenia i ścieżkę instruktorską na osobnej stronie.</p>
      <a class="sks-nav-dialog__link" href="https://stopkrwotokom-system.pl/" target="_blank" rel="noopener noreferrer">Przejdź do strony SKS</a>
    `;
    document.body.append(dialog);
  }

  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-controls", "sks-dialog");
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    if (!dialog.open) dialog.showModal();
  });
})();
