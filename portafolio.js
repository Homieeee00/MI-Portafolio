document.addEventListener("DOMContentLoaded", () => {

  const modals = document.querySelectorAll(".project-modal");

  // Abre modal — acepta tanto <a> como <button> con data-modal
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  // Botones "Ver proyecto →"
  document.querySelectorAll("[data-modal]").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal(trigger.getAttribute("data-modal"));
    });
  });

  // Botón ×
  document.querySelectorAll(".close-button").forEach(btn => {
    btn.addEventListener("click", () => {
      closeModal(btn.closest(".project-modal"));
    });
  });

  // Click fuera del contenido
  modals.forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // Tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modals.forEach(m => closeModal(m));
    }
  });

});
