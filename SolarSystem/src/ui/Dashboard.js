export function createInterface({ onReset }) {
  const resetButton = document.querySelector('#reset-view');
  resetButton?.addEventListener('click', onReset);
}