// ==UserScript==
// @name         SMARTER frame check
// @namespace    swu-med-smarter-diagnostic
// @version      1.1
// @description  Test only: shows a badge on every page and frame where userscripts run, so we can see whether SMARTER's Google frame gets them. Remove after testing.
// @match        https://script.google.com/*
// @match        https://*.googleusercontent.com/*
// @match        https://smart.med.swu.ac.th/*
// @grant        none
// @run-at       document-end
// ==/UserScript==
// Copyright (c) 2026 sproutprincepsgit. Diagnostic for SMARTER 0.5.2 on iPhone (7 Dec 2026). Reads nothing, sends nothing.
// 1.1: badge at the top (at the bottom it sat under Safari's toolbar on iPhone).
(function () {
  'use strict';
  var t0 = Math.round(performance.now() / 100) / 10;
  var where = location.hostname.replace(/^n-[a-z0-9]+-/, 'n-…-');
  var top = (function () { try { return window.top === window; } catch (e) { return false; } })();
  function show() {
    if (!document.body) { setTimeout(show, 300); return; }
    var app = !!document.getElementById('afBox') || !!document.getElementById('main');
    var b = document.createElement('div');
    b.textContent = '✓ userscripts run here · ' + (top ? 'top page' : 'frame') + ' · ' + where + (app ? ' · SMARTER app' : '') + ' · ' + t0 + ' s';
    b.style.cssText = 'position:fixed;left:6px;top:' + (top ? 60 : 90) + 'px;z-index:2147483647;background:#1E7A4C;color:#fff;font:600 12px/1.4 system-ui,sans-serif;padding:4px 8px;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none;max-width:94vw';
    document.body.appendChild(b);
  }
  show();
})();
