/*!
 * Adapted from Pingchuan Ma's homepage template
 * (https://github.com/PingchuanMa/PingchuanMa.github.io).
 * Color mode toggler based on Bootstrap's docs (https://getbootstrap.com/),
 * Copyright 2011-2025 The Bootstrap Authors,
 * Licensed under the Creative Commons Attribution 3.0 Unported License.
 */

(() => {
  'use strict';

  // Light / dark theme toggle
  const ThemeManager = {
    getStoredTheme: () => localStorage.getItem('theme'),
    setStoredTheme: theme => localStorage.setItem('theme', theme),

    getPreferredTheme() {
      const storedTheme = this.getStoredTheme();
      if (storedTheme) return storedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    },

    setTheme(theme) {
      document.documentElement.setAttribute('data-bs-theme', theme);
    },

    updateToggleButtonIcon(theme) {
      const icon = document.querySelector('#theme-toggle i');
      if (icon) icon.className = theme === 'dark' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    },

    init() {
      const initialTheme = this.getPreferredTheme();
      this.setTheme(initialTheme);
      this.updateToggleButtonIcon(initialTheme);

      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const storedTheme = this.getStoredTheme();
        if (storedTheme !== 'light' && storedTheme !== 'dark') {
          const theme = this.getPreferredTheme();
          this.setTheme(theme);
          this.updateToggleButtonIcon(theme);
        }
      });

      const toggle = document.getElementById('theme-toggle');
      if (toggle) {
        toggle.addEventListener('click', () => {
          const current = document.documentElement.getAttribute('data-bs-theme');
          const theme = current === 'dark' ? 'light' : 'dark';
          this.setStoredTheme(theme);
          this.setTheme(theme);
          this.updateToggleButtonIcon(theme);
        });
      }
    }
  };

  const Utils = {
    setFooterYear() {
      const yearElement = document.getElementById('year');
      if (yearElement) yearElement.textContent = new Date().getFullYear();
    },

    setupExternalLinks() {
      document.querySelectorAll('a[href]:not([href^="#"])').forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      });
    }
  };

  const initializeApp = () => {
    ThemeManager.init();
    Utils.setFooterYear();
    Utils.setupExternalLinks();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
  } else {
    initializeApp();
  }
})();
