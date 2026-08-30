/**
 * Contact Controller & Clipboard HUD Toast (Visual-First, No Backend Form)
 * Harsh Pandey Portfolio — 4 Interactive Contact Objects
 */

class ContactController {
  constructor() {
    this.copyBtns = document.querySelectorAll('.copy-btn, .btn-copy-action, [data-copy]');
    this.toast = document.getElementById('toast-hud');
    this.toastMessage = document.getElementById('toast-msg');
    this.toastTimer = null;

    this.init();
  }

  init() {
    this.bindCopyButtons();
  }

  bindCopyButtons() {
    this.copyBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Prevent parent anchor click if it is a secondary copy button
        if (btn.classList.contains('btn-copy-action') || btn.classList.contains('copy-btn') || btn.classList.contains('btn-contact-action')) {
          e.preventDefault();
          e.stopPropagation();
        }
        
        const textToCopy = btn.getAttribute('data-copy');
        if (textToCopy) {
          this.copyToClipboard(textToCopy);
        }
      });
    });
  }

  async copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-999999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }
      this.showToast(`COPIED: ${text}`);
    } catch (err) {
      console.warn('Clipboard write failed:', err);
      this.showToast(`COPIED: ${text}`);
    }
  }

  showToast(message) {
    if (!this.toast) return;
    if (this.toastMessage) this.toastMessage.textContent = message;

    this.toast.classList.add('show');
    if (this.toastTimer) clearTimeout(this.toastTimer);

    this.toastTimer = setTimeout(() => {
      this.toast.classList.remove('show');
    }, 3000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.contactController = new ContactController();
});
