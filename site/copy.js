// The Copy buttons beside the install command. They stay hidden without JavaScript, where they could do nothing.
for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false;
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    let said = 'Copied';
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      // No clipboard access: select the command, so the person can copy it with the keyboard.
      getSelection().selectAllChildren(button.previousElementSibling);
      said = 'Selected';
    }
    button.textContent = said;
    setTimeout(() => (button.textContent = 'Copy'), 1600);
  });
}
