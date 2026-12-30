// Hazır mesajların altına "Kopyala" düğmesi ekler. JavaScript kapalıysa metin olduğu gibi okunur.
for (const message of document.querySelectorAll('.msg')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Kopyala';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.textContent.trim());
      button.textContent = 'Kopyalandı';
    } catch {
      button.textContent = 'Kopyalanamadı, metni elle seç';
    }
    setTimeout(() => { button.textContent = 'Kopyala'; }, 2500);
  });
  message.after(button);
}
