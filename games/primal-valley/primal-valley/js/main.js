'use strict';
/* Boot. */

window.addEventListener('DOMContentLoaded', () => {
  try {
    G.initGame();
  } catch (err) {
    console.error(err);
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;background:#0a0f0b;color:#f0e6cf;font:14px monospace;padding:40px;text-align:center;z-index:99';
    box.textContent = 'The valley failed to load: ' + err.message;
    document.body.appendChild(box);
  }

  window.addEventListener('keydown', e => {
    if (e.code === 'Escape' && G.state.showHelp) {
      G.state.showHelp = false;
      G.ui.refreshPause();
    }
  });
});
