// Navegação discreta: fecha o menu naturalmente ao selecionar uma seção em telas pequenas.
document.querySelectorAll('.topbar nav a').forEach((link) => {
  link.addEventListener('click', () => {
    document.activeElement?.blur();
  });
});