/**
 * ====================================================================
 *                 HEX — STANDALONE BUNDLE
 * ====================================================================
 * Brand: HEX ()
 * Designed for Node.js servers and single-port Linux containers.
 * Run this index.js + package.json on any Node.js host.
 * ====================================================================
 */

// ========== HEX — EDIT ME ==========
const BK_CONFIG = {
  brand: "HEX",
  product: "HEX",
  nodePrefix: "HEX • ",
  channelUrl: "",
  publicPort: 2705,
  panelPath: "hex",
  dataDirHint: '.neotenet-data',
  uuid: "",
  panelToken: "",
  domain: "",
  forceHost: "",
  allowLocalHostLinks: false,
  sniHy2: "www.google.com",
  massProxyUrl: "https://www.gstatic.com",
  enable: {
    hysteria2: true,
    vlessWs: true,
    vlessHttpUpgrade: true,
    vlessGrpc: true,
    trojanWs: true,
    vlessXhttp: false,
    shadowTlsVless: true,
    shadowsocks: true,
    tuic: false,
    socks: false,
    httpProxy: false,
    argo: false
  },
  shadowTls: {
    sni: "www.microsoft.com",
    password: ""
  },
  shadowsocks: {
    method: "aes-256-gcm",
    password: ""
  },
  tuic: {
    port: 8443,
    congestionController: "bbr"
  },
  argo: {
    domain: "",
    auth: "",
    localPort: 8001
  },
  singBoxVersion: "1.11.15",
  xrayVersion: "",
  cpuLimitPercent: null
};
// ===============================================

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const net = require('node:net');
const http = require('node:http');
const { spawn, spawnSync } = require('node:child_process');
const express = require('express');
const axios = require('axios');

// --- Embedded Web Panel Assets ---
const EMBEDDED_ASSETS = {"indexHtml":"<!DOCTYPE html>\n<html lang=\"en\" dir=\"ltr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n  <meta name=\"theme-color\" content=\"#0b1020\">\n  <title>HEX | Node.js Server Panel</title>\n  <link rel=\"stylesheet\" href=\"/hex-assets/app.css\">\n  <link rel=\"icon\" href=\"/hex-assets/logo.png\">\n</head>\n<body>\n  <div class=\"bg-layer\" aria-hidden=\"true\"></div>\n  <div class=\"bg-scrim\" aria-hidden=\"true\"></div>\n\n  <main class=\"panel-shell\">\n    <header class=\"topbar glass\">\n      <div class=\"brand-lockup\">\n        <img src=\"/hex-assets/logo.png\" class=\"brand-logo\" alt=\"HEX\">\n        <div>\n          <div class=\"brand-title\">HEX</div>\n          <div class=\"brand-subtitle\" data-en=\"Personal Sing-box Server Panel\" data-fa=\"پنل اختصاصی سرورهای شخصی بر پایه Sing-box\">پنل اختصاصی سرورهای شخصی بر پایه Sing-box</div>\n        </div>\n      </div>\n\n      <div class=\"top-actions\">\n        <button class=\"control-pill\" id=\"langToggleBtn\" type=\"button\" aria-label=\"Language\">\n          <span class=\"control-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M4 5h9M8.5 5v1.2c0 4-1.7 7.2-4.3 9.1M6.2 10.1c1.5 1.7 3.4 3 5.6 3.9\"/><circle cx=\"17\" cy=\"12\" r=\"5\"/><path d=\"M12 12h10M17 7c1.2 1.4 1.8 3.1 1.8 5s-.6 3.6-1.8 5c-1.2-1.4-1.8-3.1-1.8-5s.6-3.6 1.8-5Z\"/></g></svg></span><span id=\"langLabel\">فارسی</span>\n        </button>\n        <button class=\"theme-switch\" id=\"themeToggleBtn\" type=\"button\" aria-label=\"Toggle theme\" aria-pressed=\"false\">\n          <span class=\"theme-track\" aria-hidden=\"true\">\n            <span class=\"theme-thumb\" id=\"themeIcon\"><svg viewBox=\"0 0 24 24\" class=\"ui-svg\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4\"/></svg></span>\n          </span>\n        </button>\n      </div>\n    </header>\n\n    <section class=\"hero glass\">\n      <div class=\"hero-copy\">\n        <span class=\"eyebrow\" data-en=\"NODE.JS • SING-BOX\" data-fa=\"NODE.JS • SING-BOX\">NODE.JS • SING-BOX</span>\n        <h1 data-en=\"HEX — your personal Sing-box control center\" data-fa=\"HEX؛ مرکز مدیریت فیلترشکن شخصی بر پایه Sing-box\">HEX؛ مرکز مدیریت فیلترشکن شخصی بر پایه Sing-box</h1>\n        <p data-en=\"A modern glass interface for managing personal proxy services, subscriptions and generated nodes.\" data-fa=\"یک رابط مدرن و شیشه‌ای برای مدیریت سرویس‌های شخصی، اشتراک‌ها و نودهای ساخته‌شده.\">یک رابط مدرن و شیشه‌ای برای مدیریت سرویس‌های شخصی، اشتراک‌ها و نودهای ساخته‌شده.</p>\n      </div>\n      <div class=\"hero-badge glass-inner\">\n        <span class=\"status-dot\"></span>\n        <div><strong id=\"heroStatus\" data-en=\"Online\" data-fa=\"آنلاین\">آنلاین</strong><small id=\"heroHost\">--</small></div>\n      </div>\n    </section>\n\n    <section class=\"stats-grid\">\n      <article class=\"stat glass\">\n        <span class=\"stat-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><rect x=\"4\" y=\"3.5\" width=\"16\" height=\"5.2\" rx=\"1.6\"/><rect x=\"4\" y=\"10.4\" width=\"16\" height=\"5.2\" rx=\"1.6\"/><rect x=\"4\" y=\"17.3\" width=\"16\" height=\"3.2\" rx=\"1.4\"/><path d=\"M7 6.1h.01M7 13h.01M7 19h.01\"/></g></svg></span>\n        <div><small data-en=\"PUBLIC PORT\" data-fa=\"پورت عمومی\">پورت عمومی</small><strong id=\"statPort\">--</strong></div>\n      </article>\n      <article class=\"stat glass\">\n        <span class=\"stat-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><circle cx=\"12\" cy=\"12\" r=\"8.7\"/><path d=\"M3.5 12h17M12 3.3c2.2 2.3 3.3 5.2 3.3 8.7s-1.1 6.4-3.3 8.7c-2.2-2.3-3.3-5.2-3.3-8.7S9.8 5.6 12 3.3Z\"/></g></svg></span>\n        <div><small data-en=\"HOST / IP\" data-fa=\"هاست / آی‌پی\">هاست / آی‌پی</small><strong id=\"statHost\">--</strong></div>\n      </article>\n      <article class=\"stat glass\">\n        <span class=\"stat-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><circle cx=\"12\" cy=\"12\" r=\"8.7\"/><path d=\"M12 7v5l3.5 2\"/></g></svg></span>\n        <div><small data-en=\"UPTIME\" data-fa=\"زمان فعالیت\">زمان فعالیت</small><strong id=\"statUptime\">--</strong></div>\n      </article>\n      <article class=\"stat glass\">\n        <span class=\"stat-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"m12 2.8 7.9 4.6v9.2L12 21.2l-7.9-4.6V7.4L12 2.8Z\"/><path d=\"m8.2 9.1 3.8-2.2 3.8 2.2v4.4L12 15.7l-3.8-2.2V9.1Z\"/></g></svg></span>\n        <div><small data-en=\"CORE\" data-fa=\"هسته\">هسته</small><strong id=\"statEngines\">sing-box</strong></div>\n      </article>\n    </section>\n\n    <section class=\"quick-grid\">\n      <button class=\"quick-card glass\" type=\"button\" data-scroll=\"#subsSection\">\n        <span class=\"quick-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M4 6.2h16M5.5 3.8h13A1.5 1.5 0 0 1 20 5.3v13.4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.7V5.3a1.5 1.5 0 0 1 1.5-1.5Z\"/><path d=\"M8 10h8M8 14h5\"/></g></svg></span>\n        <span><b data-en=\"Subscriptions\" data-fa=\"اشتراک‌ها\">اشتراک‌ها</b><small data-en=\"All subscription links in one drawer\" data-fa=\"همه ساب‌ها در یک بخش کشویی\">همه ساب‌ها در یک بخش کشویی</small></span>\n        <i class=\"quick-arrow\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M5 12h14M14 7l5 5-5 5\"/></g></svg></i>\n      </button>\n      <button class=\"quick-card glass\" type=\"button\" data-scroll=\"#nodesSection\">\n        <span class=\"quick-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><circle cx=\"6\" cy=\"12\" r=\"2.4\"/><circle cx=\"18\" cy=\"6\" r=\"2.4\"/><circle cx=\"18\" cy=\"18\" r=\"2.4\"/><path d=\"m8.2 10.9 7.5-3.8M8.2 13.1l7.5 3.8\"/></g></svg></span>\n        <span><b data-en=\"Nodes\" data-fa=\"نودها\">نودها</b><small data-en=\"Direct protocol links and QR\" data-fa=\"لینک مستقیم پروتکل‌ها و QR\">لینک مستقیم پروتکل‌ها و QR</small></span>\n        <i class=\"quick-arrow\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M5 12h14M14 7l5 5-5 5\"/></g></svg></i>\n      </button>\n      <button class=\"quick-card glass\" type=\"button\" id=\"logsBtn\">\n        <span class=\"quick-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z\"/><path d=\"M7 8h10M7 12h10M7 16h6\"/></g></svg></span>\n        <span><b data-en=\"Logs\" data-fa=\"لاگ‌ها\">لاگ‌ها</b><small data-en=\"Live server logs\" data-fa=\"لاگ‌های زنده سرور\">لاگ‌های زنده سرور</small></span>\n        <i class=\"quick-arrow\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M5 12h14M14 7l5 5-5 5\"/></g></svg></i>\n      </button>\n    </section>\n\n    <section class=\"accordion glass\" id=\"subsSection\">\n      <button class=\"accordion-trigger\" type=\"button\" aria-expanded=\"false\">\n        <span class=\"section-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M4 6.2h16M5.5 3.8h13A1.5 1.5 0 0 1 20 5.3v13.4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.7V5.3a1.5 1.5 0 0 1 1.5-1.5Z\"/><path d=\"M8 10h8M8 14h5\"/></g></svg></span>\n        <span class=\"section-title\"><b data-en=\"Subscription Center\" data-fa=\"مرکز اشتراک‌ها\">مرکز اشتراک‌ها</b><small data-en=\"Open to view all client-ready subscriptions\" data-fa=\"برای مشاهده همه اشتراک‌های آماده کلاینت باز کنید\">برای مشاهده همه اشتراک‌های آماده کلاینت باز کنید</small></span>\n        <span class=\"chevron\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"m6.5 9 5.5 6 5.5-6\"/></g></svg></span>\n      </button>\n      <div class=\"accordion-body\">\n        <div class=\"subscription-grid\">\n          <article class=\"sub-card glass-inner\">\n            <div class=\"sub-top\"><span class=\"sub-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M12 3 19 6v5.2c0 4.7-2.9 8.1-7 9.8-4.1-1.7-7-5.1-7-9.8V6l7-3Z\"/><path d=\"m9 12 2 2 4-4\"/></g></svg></span><div><b data-en=\"HEX • Hiddify / v2ray\" data-fa=\"HEX • اشتراک Hiddify / v2ray\">HEX • اشتراک Hiddify / v2ray</b><small data-en=\"Recommended compatibility profile\" data-fa=\"پروفایل سازگار پیشنهادی\">پروفایل سازگار پیشنهادی</small></div></div>\n            <div class=\"copy-row\"><input id=\"urlSubCompat\" readonly><button data-action=\"copy-input\" data-target=\"urlSubCompat\" class=\"btn-main\" data-en=\"Copy\" data-fa=\"کپی\">کپی</button><button data-action=\"qr-input\" data-target=\"urlSubCompat\" class=\"btn-icon\" aria-label=\"QR\">QR</button></div>\n          </article>\n          <article class=\"sub-card glass-inner\">\n            <div class=\"sub-top\"><span class=\"sub-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"M9.5 14.5 8 16a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0\"/><path d=\"m14.5 9.5 1.5-1.5a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0\"/><path d=\"m8.5 15.5 7-7\"/></g></svg></span><div><b data-en=\"HEX • Clash Meta / Mihomo\" data-fa=\"HEX • Clash Meta / Mihomo\">HEX • Clash Meta / Mihomo</b><small data-en=\"YAML profile\" data-fa=\"پروفایل YAML\">پروفایل YAML</small></div></div>\n            <div class=\"copy-row\"><input id=\"urlClash\" readonly><button data-action=\"copy-input\" data-target=\"urlClash\" class=\"btn-main\" data-en=\"Copy\" data-fa=\"کپی\">کپی</button><button data-action=\"qr-input\" data-target=\"urlClash\" class=\"btn-icon\">QR</button></div>\n          </article>\n          <article class=\"sub-card glass-inner\">\n            <div class=\"sub-top\"><span class=\"sub-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"m12 2.8 7.9 4.6v9.2L12 21.2l-7.9-4.6V7.4L12 2.8Z\"/><path d=\"m8.2 9.1 3.8-2.2 3.8 2.2v4.4L12 15.7l-3.8-2.2V9.1Z\"/></g></svg></span><div><b data-en=\"HEX • Sing-box JSON\" data-fa=\"HEX • کانفیگ Sing-box\">HEX • کانفیگ Sing-box</b><small data-en=\"Native JSON client profile\" data-fa=\"پروفایل JSON برای کلاینت\">پروفایل JSON برای کلاینت</small></div></div>\n            <div class=\"copy-row\"><input id=\"urlSb\" readonly><button data-action=\"copy-input\" data-target=\"urlSb\" class=\"btn-main\" data-en=\"Copy\" data-fa=\"کپی\">کپی</button></div>\n          </article>\n          <article class=\"sub-card glass-inner\">\n            <div class=\"sub-top\"><span class=\"sub-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><circle cx=\"6\" cy=\"12\" r=\"2.4\"/><circle cx=\"18\" cy=\"6\" r=\"2.4\"/><circle cx=\"18\" cy=\"18\" r=\"2.4\"/><path d=\"m8.2 10.9 7.5-3.8M8.2 13.1l7.5 3.8\"/></g></svg></span><div><b data-en=\"HEX • Advanced\" data-fa=\"HEX • اشتراک پیشرفته\">HEX • اشتراک پیشرفته</b><small data-en=\"Full protocol set for advanced clients\" data-fa=\"مجموعه کامل پروتکل‌ها برای کلاینت‌های پیشرفته\">مجموعه کامل پروتکل‌ها برای کلاینت‌های پیشرفته</small></div></div>\n            <div class=\"copy-row\"><input id=\"urlSubFull\" readonly><button data-action=\"copy-input\" data-target=\"urlSubFull\" class=\"btn-main\" data-en=\"Copy\" data-fa=\"کپی\">کپی</button></div>\n          </article>\n          <article class=\"sub-card glass-inner wide\">\n            <div class=\"sub-top\"><span class=\"sub-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><rect x=\"4\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M14 14h3v3h-3zM18 18h2M14 20h2M20 14v2\"/></g></svg></span><div><b data-en=\"HEX • Hiddify Direct\" data-fa=\"HEX • Hiddify Direct\">HEX • Hiddify Direct</b><small data-en=\"Dedicated Hiddify import endpoint\" data-fa=\"لینک اختصاصی برای ایمپورت Hiddify\">لینک اختصاصی برای ایمپورت Hiddify</small></div></div>\n            <div class=\"copy-row\"><input id=\"urlHiddify\" readonly><button data-action=\"copy-input\" data-target=\"urlHiddify\" class=\"btn-main\" data-en=\"Copy\" data-fa=\"کپی\">کپی</button><button data-action=\"qr-input\" data-target=\"urlHiddify\" class=\"btn-icon\">QR</button></div>\n          </article>\n        </div>\n      </div>\n    </section>\n\n    <section class=\"accordion glass\" id=\"nodesSection\">\n      <button class=\"accordion-trigger\" type=\"button\" aria-expanded=\"false\">\n        <span class=\"section-icon\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><circle cx=\"6\" cy=\"12\" r=\"2.4\"/><circle cx=\"18\" cy=\"6\" r=\"2.4\"/><circle cx=\"18\" cy=\"18\" r=\"2.4\"/><path d=\"m8.2 10.9 7.5-3.8M8.2 13.1l7.5 3.8\"/></g></svg></span>\n        <span class=\"section-title\"><b data-en=\"Protocol Nodes\" data-fa=\"نودهای پروتکل\">نودهای پروتکل</b><small data-en=\"Open to view every generated node\" data-fa=\"برای مشاهده همه نودهای ساخته‌شده باز کنید\">برای مشاهده همه نودهای ساخته‌شده باز کنید</small></span>\n        <span class=\"chevron\"><svg class=\"ui-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.45\" stop-color=\"#dbeafe\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><filter id=\"s\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"2\" stdDeviation=\"1.7\" flood-color=\"#000\" flood-opacity=\".45\"/></filter></defs><g fill=\"none\" stroke=\"url(#g)\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"url(#s)\"><path d=\"m6.5 9 5.5 6 5.5-6\"/></g></svg></span>\n      </button>\n      <div class=\"accordion-body\">\n        <div class=\"nodes-toolbar\">\n          <span class=\"live-chip\"><i></i><span data-en=\"Live nodes\" data-fa=\"نودهای فعال\">نودهای فعال</span></span>\n          <span id=\"nodeCount\">--</span>\n        </div>\n        <div class=\"nodes-grid\" id=\"nodesContainer\"><div class=\"empty-state\" data-en=\"Loading nodes...\" data-fa=\"در حال دریافت نودها...\">در حال دریافت نودها...</div></div>\n      </div>\n    </section>\n\n    <section class=\"footer-strip glass-inner\">\n      <span>HEX</span>\n      <span data-en=\"Node.js panel • Sing-box core and subscriptions preserved\" data-fa=\"پنل Node.js • هسته Sing-box و سیستم اشتراک‌ها بدون تغییر\">پنل Node.js • هسته Sing-box و سیستم اشتراک‌ها بدون تغییر</span>\n    </section>\n  </main>\n\n  <div class=\"drawer-backdrop\" id=\"drawerBackdrop\" aria-hidden=\"true\"></div>\n  <aside class=\"log-drawer glass\" id=\"logDrawer\" aria-hidden=\"true\">\n    <div class=\"drawer-head\">\n      <div><b data-en=\"Server Logs\" data-fa=\"لاگ‌های سرور\">لاگ‌های سرور</b><small data-en=\"Recent engine output\" data-fa=\"آخرین خروجی هسته‌ها\">آخرین خروجی هسته‌ها</small></div>\n      <button class=\"icon-glass\" id=\"closeLogs\" type=\"button\">×</button>\n    </div>\n    <pre id=\"logOutput\">Loading...</pre>\n    <button class=\"btn-main refresh-log\" id=\"refreshLogs\" type=\"button\" data-en=\"Refresh\" data-fa=\"به‌روزرسانی\">به‌روزرسانی</button>\n  </aside>\n\n  <div class=\"toast\" id=\"bkToast\"></div>\n\n  <div class=\"qr-modal\" id=\"qrModal\" aria-hidden=\"true\">\n    <div class=\"qr-card glass\">\n      <button class=\"icon-glass qr-close\" id=\"qrCloseBtn\" type=\"button\">×</button>\n      <div id=\"qrcodeWrapper\"></div>\n      <small data-en=\"Scan with your proxy client\" data-fa=\"با کلاینت پروکسی اسکن کنید\">با کلاینت پروکسی اسکن کنید</small>\n    </div>\n  </div>\n\n  <script src=\"/hex-assets/app.js\"></script>\n</body>\n</html>","appCss":"/* HEX Revamp — lightweight glass UI */\n:root{\n  --bg:#07101f;--panel:rgba(10,17,31,.38);--panel-strong:rgba(12,20,38,.58);\n  --line:rgba(255,255,255,.13);--text:#f8fbff;--muted:#aab6ca;--accent:#8b5cf6;--accent2:#22d3ee;\n  --shadow:0 18px 55px rgba(0,0,0,.30);--radius:24px;--ease:cubic-bezier(.22,.8,.24,1)\n}\nhtml[data-theme=\"light\"]{\n  --bg:#eaf0f8;--panel:rgba(255,255,255,.30);--panel-strong:rgba(255,255,255,.48);\n  --line:rgba(15,23,42,.11);--text:#101827;--muted:#5d6b80;--accent:#6d28d9;--accent2:#0891b2;\n  --shadow:0 18px 45px rgba(31,41,55,.13)\n}\nhtml[data-theme=\"light\"] body,html[data-theme=\"light\"] body *{color:#000;text-shadow:0 0 2px #fff,0 0 5px #fff}\nhtml[data-theme=\"light\"] body .ui-svg,html[data-theme=\"light\"] body svg{color:initial;text-shadow:none}\n*{box-sizing:border-box}\nhtml{scroll-behavior:smooth}\nbody{margin:0;min-height:100vh;background:var(--bg);color:var(--text);font-family:Inter,\"Segoe UI\",Tahoma,Arial,sans-serif;line-height:1.45;overflow-x:hidden}html[dir=\"rtl\"] body{font-family:\"B Nazanin\",B Nazanin,Tahoma,Arial,sans-serif}\nbutton,input{font:inherit}\nbutton,a{touch-action:manipulation}\nbutton{color:inherit}\n.bg-layer{position:fixed;inset:0;z-index:-3;background:url(\"/hex-assets/panel-bg.jpg\") center center/cover no-repeat;transform:translateZ(0)}\n.bg-scrim{position:fixed;inset:0;z-index:-2;background:linear-gradient(135deg,rgba(2,7,18,.25),rgba(6,13,29,.10) 52%,rgba(3,8,19,.28));backdrop-filter:saturate(1.08) contrast(1.02);-webkit-backdrop-filter:saturate(1.08) contrast(1.02)}\nhtml[data-theme=\"light\"] .bg-scrim{background:linear-gradient(135deg,rgba(238,244,252,.34),rgba(238,244,252,.18),rgba(225,235,247,.38))}\n.panel-shell{width:min(1120px,calc(100% - 28px));margin:14px auto 34px}\n.glass,.glass-inner{border:1px solid rgba(255,255,255,.16);background:var(--panel);box-shadow:var(--shadow),inset 0 1px 0 rgba(255,255,255,.10);backdrop-filter:blur(35px) saturate(135%);-webkit-backdrop-filter:blur(35px) saturate(135%)}\n.glass{border-radius:var(--radius)}\n.glass-inner{border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,.12)}\n.topbar{min-height:76px;padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:14px;position:sticky;top:10px;z-index:30}\n.brand-lockup{display:flex;align-items:center;gap:12px;min-width:0}\n.brand-logo{width:48px;height:48px;border-radius:15px;object-fit:cover;box-shadow:0 8px 24px rgba(124,58,237,.32)}\n.brand-title{font-size:1.2rem;font-weight:850;letter-spacing:.2px}\n.brand-subtitle{font-size:.76rem;color:var(--muted);margin-top:2px}\n.top-actions{display:flex;align-items:center;gap:7px}\n.icon-glass{width:43px;height:43px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.07);display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;text-decoration:none;transition:transform .22s var(--ease),background .22s ease,border-color .22s ease}\n.icon-glass:hover{transform:translateY(-2px);background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.25)}\n.mini-icon{font-size:1.05rem}\n.hero{margin-top:14px;padding:27px;display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:190px;overflow:hidden;position:relative}\n.hero:after{content:\"\";position:absolute;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,.28),transparent 68%);inset:auto -90px -120px auto;pointer-events:none}\n.hero-copy{max-width:720px}\n.eyebrow{font-size:.72rem;font-weight:800;letter-spacing:1.5px;color:#c4b5fd}\n.hero h1{font-size:clamp(1.55rem,3.5vw,2.65rem);line-height:1.15;margin:10px 0 9px}\n.hero p{margin:0;color:var(--muted);max-width:650px}\n.hero-badge{display:flex;align-items:center;gap:10px;padding:12px 15px;min-width:155px}\n.status-dot{width:10px;height:10px;border-radius:50%;background:#34d399;box-shadow:0 0 0 5px rgba(52,211,153,.12),0 0 18px rgba(52,211,153,.6)}\n.hero-badge strong,.hero-badge small{display:block}.hero-badge small{font-size:.72rem;color:var(--muted);max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:11px;margin-top:12px}\n.stat{min-height:94px;padding:14px;display:flex;align-items:center;gap:12px}\n.stat-icon,.quick-icon,.section-icon,.sub-icon{display:grid;place-items:center;flex:0 0 auto;border:1px solid rgba(255,255,255,.17);background:linear-gradient(145deg,rgba(255,255,255,.18),rgba(255,255,255,.055));box-shadow:inset 1px 1px 0 rgba(255,255,255,.18),0 10px 25px rgba(0,0,0,.18)}\n.stat-icon{width:46px;height:46px;border-radius:15px;font-size:1.25rem}\n.stat small,.stat strong{display:block}.stat small{font-size:.68rem;color:var(--muted);font-weight:700;letter-spacing:.7px}.stat strong{font-size:1rem;margin-top:2px;word-break:break-word}\n.quick-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-top:12px}\n.quick-card{border:1px solid var(--line);padding:13px 14px;border-radius:20px;background:var(--panel);box-shadow:var(--shadow);backdrop-filter:blur(35px);-webkit-backdrop-filter:blur(35px);display:flex;align-items:center;text-align:start;gap:12px;cursor:pointer;transition:transform .22s var(--ease),border-color .22s ease,background .22s ease}\n.quick-card:hover{transform:translateY(-3px);border-color:rgba(167,139,250,.45);background:var(--panel-strong)}\n.quick-card>span:nth-child(2){min-width:0;flex:1}.quick-card b,.quick-card small{display:block}.quick-card b{font-size:.92rem}.quick-card small{color:var(--muted);font-size:.71rem;margin-top:3px}.quick-card i{font-style:normal;opacity:.65;font-size:1.15rem}.quick-icon{width:43px;height:43px;border-radius:14px;color:#ddd6fe}\n.accordion{margin-top:12px;overflow:hidden}\n.accordion-trigger{width:100%;min-height:78px;padding:13px 16px;border:0;background:transparent;display:flex;align-items:center;gap:12px;text-align:start;cursor:pointer}\n.section-icon{width:45px;height:45px;border-radius:15px;color:#ddd6fe;font-size:1.15rem}\n.section-title{min-width:0;flex:1}.section-title b,.section-title small{display:block}.section-title b{font-size:1rem}.section-title small{font-size:.72rem;color:var(--muted);margin-top:2px}.chevron{font-size:1.5rem;opacity:.7;transition:transform .3s var(--ease)}.accordion.open .chevron{transform:rotate(180deg)}\n.accordion-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .38s var(--ease);overflow:hidden}.accordion.open .accordion-body{grid-template-rows:1fr}.accordion-body>div{min-height:0;overflow:hidden}.subscription-grid{padding:0 14px 14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.sub-card{padding:13px}.sub-card.wide{grid-column:1/-1}.sub-top{display:flex;align-items:center;gap:10px;margin-bottom:11px}.sub-icon{width:39px;height:39px;border-radius:13px;font-weight:900;color:#c4b5fd}.sub-top b,.sub-top small{display:block}.sub-top b{font-size:.83rem}.sub-top small{font-size:.68rem;color:var(--muted);margin-top:2px}.copy-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:7px}.copy-row input{width:100%;min-width:0;height:40px;padding:0 10px;border:1px solid var(--line);border-radius:12px;background:rgba(0,0,0,.15);color:var(--muted);outline:none;font-size:.72rem;direction:ltr;text-overflow:ellipsis}.btn-main,.btn-icon{height:40px;border:1px solid var(--line);border-radius:12px;padding:0 13px;cursor:pointer;transition:transform .2s var(--ease),filter .2s ease}.btn-main{background:linear-gradient(135deg,var(--accent),#6d28d9);color:#fff;font-weight:800}.btn-icon{background:rgba(255,255,255,.07);min-width:48px}.btn-main:hover,.btn-icon:hover{transform:translateY(-2px);filter:brightness(1.08)}\n.nodes-toolbar{padding:0 14px 10px;display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.72rem}.live-chip{display:inline-flex;align-items:center;gap:6px}.live-chip i{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 12px #34d399}.nodes-grid{padding:0 14px 14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.node-card{padding:13px}.node-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}.node-title{font-size:.83rem;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.node-type{font-size:.64rem;padding:4px 8px;border:1px solid var(--line);border-radius:999px;color:#d8d4fe;background:rgba(139,92,246,.12);white-space:nowrap}.node-copy{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:7px}.node-copy input{height:39px;width:100%;min-width:0;border:1px solid var(--line);border-radius:11px;background:rgba(0,0,0,.14);color:var(--muted);padding:0 9px;font-size:.7rem;direction:ltr;text-overflow:ellipsis}.empty-state{grid-column:1/-1;padding:28px;text-align:center;color:var(--muted)}\n.footer-strip{margin-top:12px;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--muted);font-size:.7rem}.footer-strip span:first-child{color:var(--text);font-weight:850}.footer-strip a{color:#c4b5fd;text-decoration:none}\n.drawer-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.42);opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:60}.drawer-backdrop.open{opacity:1;pointer-events:auto}.log-drawer{position:fixed;z-index:61;top:12px;bottom:12px;right:12px;width:min(720px,calc(100% - 24px));padding:14px;display:flex;flex-direction:column;transform:translateX(calc(100% + 30px));transition:transform .38s var(--ease)}html[dir=\"ltr\"] .log-drawer{right:auto;left:12px;transform:translateX(calc(-100% - 30px))}.log-drawer.open{transform:translateX(0)}.drawer-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:10px}.drawer-head b,.drawer-head small{display:block}.drawer-head small{font-size:.7rem;color:var(--muted);margin-top:2px}#logOutput{flex:1;min-height:0;margin:0;border:1px solid var(--line);border-radius:15px;background:rgba(0,0,0,.22);padding:12px;overflow:auto;direction:ltr;text-align:left;color:#cbd5e1;font:12px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap}.refresh-log{margin-top:10px}\n.toast{position:fixed;left:50%;bottom:24px;z-index:100;transform:translate(-50%,20px);opacity:0;pointer-events:none;padding:10px 15px;border:1px solid var(--line);border-radius:13px;background:var(--panel-strong);box-shadow:var(--shadow);font-size:.78rem;transition:opacity .25s ease,transform .25s var(--ease)}.toast.show{opacity:1;transform:translate(-50%,0)}\n.qr-modal{position:fixed;inset:0;display:grid;place-items:center;padding:18px;background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .25s ease;z-index:90}.qr-modal.open{opacity:1;pointer-events:auto}.qr-card{width:min(330px,100%);padding:20px;text-align:center;position:relative}.qr-close{position:absolute;top:9px;right:9px}.qr-card #qrcodeWrapper{padding:18px 0 12px}.qr-card img{max-width:220px;width:100%;height:auto;border-radius:10px;background:#fff;padding:7px}.qr-card small{color:var(--muted)}\n@media (max-width:820px){.stats-grid{grid-template-columns:repeat(2,1fr)}.quick-grid{grid-template-columns:1fr}.hero{align-items:flex-start;flex-direction:column}.hero-badge{min-width:0;width:100%}.subscription-grid,.nodes-grid{grid-template-columns:1fr}.sub-card.wide{grid-column:auto}}\n@media (max-width:560px){\n  .panel-shell{width:calc(100% - 14px);margin:7px auto 20px}\n  .topbar{top:5px;min-height:64px;padding:8px 9px;border-radius:19px}.brand-logo{width:42px;height:42px;border-radius:13px}.brand-title{font-size:1rem}.brand-subtitle{font-size:.64rem}\n  .top-actions{gap:5px}.icon-glass{width:38px;height:38px;border-radius:12px;font-size:.72rem}.mini-icon{font-size:.9rem}\n  .hero{margin-top:9px;padding:20px 16px;min-height:0;border-radius:20px}.hero h1{font-size:1.45rem}.hero p{font-size:.77rem}.eyebrow{font-size:.61rem}\n  .stats-grid{gap:8px;margin-top:9px}.stat{min-height:82px;padding:11px 10px;gap:9px;border-radius:18px}.stat-icon{width:38px;height:38px;border-radius:12px;font-size:1rem}.stat small{font-size:.59rem}.stat strong{font-size:.84rem}\n  .quick-card{padding:11px;border-radius:17px}.quick-icon{width:39px;height:39px;border-radius:12px}.quick-card b{font-size:.82rem}.quick-card small{font-size:.64rem}\n  .accordion-trigger{min-height:72px;padding:11px}.section-icon{width:41px;height:41px;border-radius:13px}.section-title b{font-size:.87rem}.section-title small{font-size:.62rem}.subscription-grid,.nodes-grid{padding:0 9px 9px;gap:8px}.sub-card,.node-card{padding:10px;border-radius:16px}.sub-top b,.node-title{font-size:.74rem}.sub-top small{font-size:.61rem}.copy-row,.node-copy{grid-template-columns:minmax(0,1fr) auto}.copy-row input,.node-copy input{grid-column:1/-1;height:37px}.btn-main,.btn-icon{height:37px}.node-type{font-size:.57rem}.footer-strip{flex-wrap:wrap;padding:11px;font-size:.61rem}\n}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}}\n\n\n/* HEX visual layer — UI only */\n.ui-svg{width:22px;height:22px;display:block;overflow:visible}\n.stat-icon .ui-svg,.quick-icon .ui-svg,.section-icon .ui-svg,.sub-icon .ui-svg{width:23px;height:23px}\n.control-icon .ui-svg{width:19px;height:19px}\n.icon-glass .ui-svg{width:20px;height:20px}\n\n.control-pill{height:43px;min-width:72px;padding:0 12px;border:1px solid rgba(255,255,255,.18);border-radius:15px;background:linear-gradient(145deg,rgba(255,255,255,.18),rgba(255,255,255,.055));box-shadow:inset 1px 1px 0 rgba(255,255,255,.18),0 9px 24px rgba(0,0,0,.22);display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;color:#fff;transition:transform .22s var(--ease),filter .22s ease,border-color .22s ease}\n.control-pill:hover{transform:translateY(-2px);filter:brightness(1.08);border-color:rgba(255,255,255,.34)}\n.theme-switch{width:76px;height:43px;padding:3px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:linear-gradient(145deg,rgba(255,255,255,.17),rgba(255,255,255,.055));box-shadow:inset 1px 1px 0 rgba(255,255,255,.16),0 9px 24px rgba(0,0,0,.22);cursor:pointer;position:relative;transition:transform .22s var(--ease),filter .22s ease}\n.theme-switch:hover{transform:translateY(-2px);filter:brightness(1.08)}\n.theme-track{position:relative;display:block;width:100%;height:100%;border-radius:999px;background:linear-gradient(90deg,rgba(34,211,238,.28),rgba(139,92,246,.38));box-shadow:inset 0 2px 5px rgba(0,0,0,.22)}\n.theme-track:before,.theme-track:after{content:'';position:absolute;top:50%;transform:translateY(-50%);font-size:13px;opacity:.78}.theme-track:before{content:'☀';left:9px}.theme-track:after{content:'☾';right:9px}\n.theme-thumb{position:absolute;top:3px;left:3px;width:29px;height:29px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#fff,#dbeafe 48%,#a78bfa);box-shadow:0 5px 13px rgba(0,0,0,.38),inset 1px 1px 0 rgba(255,255,255,.9);transition:transform .38s var(--ease)}\n.theme-thumb .ui-svg{width:17px;height:17px}.theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(37px)}\n\n.icon-glass{box-shadow:inset 1px 1px 0 rgba(255,255,255,.16),0 9px 24px rgba(0,0,0,.20)}\n.quick-icon,.stat-icon,.section-icon,.sub-icon{position:relative;overflow:hidden;background:linear-gradient(145deg,rgba(255,255,255,.23),rgba(255,255,255,.055));box-shadow:inset 1px 1px 0 rgba(255,255,255,.23),inset -2px -2px 6px rgba(0,0,0,.10),0 11px 26px rgba(0,0,0,.22);color:#fff}\n.quick-icon:after,.stat-icon:after,.section-icon:after,.sub-icon:after{content:'';position:absolute;inset:2px;border-radius:inherit;border-top:1px solid rgba(255,255,255,.24);pointer-events:none}\n.quick-icon .ui-svg,.stat-icon .ui-svg,.section-icon .ui-svg,.sub-icon .ui-svg{filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}\n.quick-arrow{width:42px;height:42px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.05));box-shadow:inset 1px 1px 0 rgba(255,255,255,.2),0 9px 22px rgba(0,0,0,.18);opacity:1!important}\n.quick-arrow .ui-svg{width:21px;height:21px;color:#fff}\n\n.chevron{width:43px;height:43px;display:grid;place-items:center;flex:0 0 auto;border-radius:14px;color:#fff;background:linear-gradient(145deg,rgba(255,255,255,.24),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.18);box-shadow:inset 1px 1px 0 rgba(255,255,255,.22),0 9px 22px rgba(0,0,0,.28);opacity:1;transition:transform .34s var(--ease),filter .22s ease,background .22s ease}\n.chevron .ui-svg{width:24px;height:24px}.accordion.open .chevron{transform:rotate(180deg);background:linear-gradient(145deg,rgba(139,92,246,.46),rgba(34,211,238,.16));filter:brightness(1.08)}\n\n/* Reliable collapsing: JS sets an exact max-height, so content always closes. */\n.accordion-body{display:block;max-height:0;opacity:0;overflow:hidden;transition:max-height .42s var(--ease),opacity .22s ease;padding:0}\n.accordion.open .accordion-body{max-height:0;opacity:1}\n.accordion-body>div{min-height:0;overflow:visible}\n\n.hero,.topbar,.stat,.quick-card,.accordion,.channel-card,.footer-strip{background:var(--panel)}\n.hero{border-color:rgba(255,255,255,.17)}\n.hero:after{background:radial-gradient(circle,rgba(139,92,246,.20),transparent 68%)}\n\n.channel-card{margin-top:12px;padding:16px;display:flex;align-items:center;gap:14px;position:relative;overflow:hidden}\n.channel-card:before{content:'';position:absolute;inset:auto -70px -100px auto;width:260px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.18),transparent 68%);pointer-events:none}\n.channel-mark{width:58px;height:58px;display:grid;place-items:center;flex:0 0 auto;border-radius:18px;background:linear-gradient(145deg,rgba(255,255,255,.24),rgba(139,92,246,.16));box-shadow:inset 1px 1px 0 rgba(255,255,255,.25),0 12px 28px rgba(0,0,0,.24)}\n.channel-mark .ui-svg{width:32px;height:32px}\n.channel-copy{min-width:0;flex:1}.channel-kicker{display:block;font-size:.62rem;font-weight:900;letter-spacing:1.2px;color:#c4b5fd}.channel-copy b{display:block;font-size:1.05rem;margin-top:2px}.channel-copy p{margin:4px 0 0;color:var(--muted);font-size:.72rem;max-width:760px}\n.channel-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:43px;padding:0 14px;border:1px solid rgba(255,255,255,.17);border-radius:14px;background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;text-decoration:none;font-weight:850;white-space:nowrap;box-shadow:0 10px 24px rgba(37,99,235,.22),inset 1px 1px 0 rgba(255,255,255,.22);transition:transform .22s var(--ease),filter .22s ease}\n.channel-button:hover{transform:translateY(-2px);filter:brightness(1.08)}.channel-button .ui-svg{width:18px;height:18px}\n\n@media (max-width:560px){\n .control-pill{height:38px;min-width:62px;padding:0 9px;border-radius:12px}.theme-switch{width:65px;height:38px}.theme-thumb{width:26px;height:26px}.theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(30px)}\n .theme-track:before{left:8px}.theme-track:after{right:8px}.channel-card{align-items:flex-start;flex-wrap:wrap;padding:13px}.channel-mark{width:50px;height:50px;border-radius:15px}.channel-copy{width:calc(100% - 64px)}.channel-copy p{font-size:.66rem}.channel-button{width:100%;min-height:40px}.chevron{width:39px;height:39px}.quick-arrow{width:39px;height:39px}\n}\n\n/* HEX — reference UI polish */\n.theme-switch{width:142px;height:48px;padding:3px;border:1px solid rgba(255,255,255,.30);border-radius:999px;background:linear-gradient(145deg,rgba(255,255,255,.25),rgba(255,255,255,.07));box-shadow:inset 1px 1px 0 rgba(255,255,255,.42),inset -2px -2px 7px rgba(0,0,0,.18),0 12px 28px rgba(0,0,0,.28);position:relative;overflow:hidden;cursor:pointer;transition:transform .22s var(--ease),filter .22s ease}\n.theme-switch:hover{transform:translateY(-2px);filter:brightness(1.07)}\n.theme-track{position:relative;width:100%;height:100%;display:block;border-radius:999px;overflow:hidden;background:linear-gradient(100deg,rgba(248,250,252,.28),rgba(148,163,184,.20) 48%,rgba(15,23,42,.42));box-shadow:inset 0 2px 8px rgba(0,0,0,.24),inset 0 -1px 0 rgba(255,255,255,.12)}\n.theme-side{position:absolute;inset-block:0;display:flex;align-items:center;gap:6px;font-size:10px;font-weight:900;letter-spacing:.65px;color:rgba(255,255,255,.82);text-shadow:0 1px 2px rgba(0,0,0,.45);pointer-events:none}\n.theme-side-light{left:10px}.theme-side-dark{right:10px}\n.theme-side-icon{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}\n.theme-thumb{position:absolute;top:4px;left:4px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#ffffff 0%,#e8f0ff 52%,#a78bfa 100%);border:1px solid rgba(255,255,255,.68);box-shadow:inset 2px 2px 2px rgba(255,255,255,.88),inset -2px -2px 4px rgba(71,85,105,.20),0 7px 15px rgba(0,0,0,.34);transition:transform .42s cubic-bezier(.22,.8,.24,1)}\n.theme-thumb .ui-svg{width:20px;height:20px;fill:none;stroke:#334155;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 1px rgba(255,255,255,.65))}\n.theme-switch[data-state=\"dark\"] .theme-thumb{transform:translateX(92px)}\n.theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(0)}\n.theme-switch[data-state=\"dark\"] .theme-side-dark,.theme-switch[data-state=\"light\"] .theme-side-light{color:#fff}\n.control-pill,.icon-glass{background:linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.055));box-shadow:inset 1px 1px 0 rgba(255,255,255,.28),inset -2px -2px 5px rgba(0,0,0,.10),0 10px 25px rgba(0,0,0,.24)}\n.control-icon .ui-svg,.icon-glass .ui-svg{filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}\n\n/* The second reference is a clean outline icon language: keep every icon crisp and consistent. */\n.ui-svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}\n.stat-icon,.quick-icon,.section-icon,.sub-icon,.quick-arrow,.chevron{color:#fff}\n.stat-icon .ui-svg,.quick-icon .ui-svg,.section-icon .ui-svg,.sub-icon .ui-svg,.quick-arrow .ui-svg,.chevron .ui-svg{filter:drop-shadow(0 2px 2px rgba(0,0,0,.48))}\n.section-icon,.quick-icon,.stat-icon,.sub-icon{background:linear-gradient(145deg,rgba(255,255,255,.25),rgba(255,255,255,.06));border-color:rgba(255,255,255,.24);box-shadow:inset 1px 1px 0 rgba(255,255,255,.30),inset -2px -2px 6px rgba(0,0,0,.12),0 12px 26px rgba(0,0,0,.25)}\n.chevron{width:46px;height:46px;border-radius:15px;border:1px solid rgba(255,255,255,.25);background:linear-gradient(145deg,rgba(255,255,255,.28),rgba(255,255,255,.07));box-shadow:inset 1px 1px 0 rgba(255,255,255,.34),inset -2px -2px 5px rgba(0,0,0,.12),0 10px 24px rgba(0,0,0,.28);opacity:1}\n.chevron .ui-svg{width:25px;height:25px;stroke-width:2.2}\n.accordion.open .chevron{background:linear-gradient(145deg,rgba(139,92,246,.52),rgba(34,211,238,.18));filter:brightness(1.08);box-shadow:inset 1px 1px 0 rgba(255,255,255,.34),0 10px 26px rgba(139,92,246,.20)}\n\n/* Reliable accordion animation: inline max-height from JS controls the real content height. */\n.accordion-body{display:block;max-height:0;opacity:0;overflow:hidden;transition:max-height .42s var(--ease),opacity .22s ease;padding:0}\n.accordion.open .accordion-body{opacity:1}\n.accordion-body>div{min-height:0;overflow:visible}\n\n.glass,.glass-inner{background:rgba(8,15,30,.28);border-color:rgba(255,255,255,.18);backdrop-filter:blur(35px) saturate(150%);-webkit-backdrop-filter:blur(35px) saturate(150%)}\nhtml[data-theme=\"light\"] .glass,html[data-theme=\"light\"] .glass-inner{background:rgba(255,255,255,.27);border-color:rgba(255,255,255,.38)}\n@media (max-width:560px){.theme-switch{width:112px;height:40px}.theme-thumb{width:32px;height:32px;top:3px;left:3px}.theme-switch[data-state=\"dark\"] .theme-thumb{transform:translateX(72px)}.theme-side{font-size:8px;gap:4px}.theme-side-light{left:7px}.theme-side-dark{right:7px}.theme-side-icon{width:16px;height:16px}.control-pill{height:38px;min-width:62px}.chevron{width:40px;height:40px}.chevron .ui-svg{width:22px;height:22px}}\n\n@media (max-width: 700px){.bg-layer{background-position:54% center;background-size:cover}.glass,.glass-inner{backdrop-filter:blur(7px) saturate(132%);-webkit-backdrop-filter:blur(7px) saturate(132%)}}\n\n\n/* HEX final UI polish: clearer background + stable icon-only theme switch */\n.glass,.glass-inner{\n  background:rgba(8,15,30,.16)!important;\n  border-color:rgba(255,255,255,.16);\n  backdrop-filter:blur(2px) saturate(122%)!important;\n  -webkit-backdrop-filter:blur(2px) saturate(122%)!important;\n}\nhtml[data-theme=\"light\"] .glass,html[data-theme=\"light\"] .glass-inner{\n  background:rgba(255,255,255,.16)!important;\n  border-color:rgba(255,255,255,.28);\n}\n\n.control-pill,.icon-glass,.quick-arrow,.chevron{\n  backdrop-filter:blur(2px) saturate(122%);\n  -webkit-backdrop-filter:blur(2px) saturate(122%);\n}\n\n.theme-switch{\n  width:86px!important;\n  height:42px!important;\n  padding:3px!important;\n  border:1px solid rgba(255,255,255,.24)!important;\n  border-radius:999px!important;\n  background:rgba(255,255,255,.10)!important;\n  box-shadow:inset 0 1px 2px rgba(255,255,255,.20),inset 0 -2px 5px rgba(0,0,0,.16),0 8px 20px rgba(0,0,0,.20)!important;\n  overflow:hidden!important;\n}\n.theme-track{\n  position:relative!important;\n  width:100%!important;\n  height:100%!important;\n  border-radius:999px!important;\n  overflow:hidden!important;\n  background:rgba(15,23,42,.18)!important;\n  box-shadow:inset 0 1px 5px rgba(0,0,0,.20)!important;\n}\n.theme-side{\n  position:absolute!important;\n  top:50%!important;\n  bottom:auto!important;\n  transform:translateY(-50%)!important;\n  width:30px!important;\n  height:30px!important;\n  display:grid!important;\n  place-items:center!important;\n  gap:0!important;\n  color:rgba(255,255,255,.82)!important;\n  pointer-events:none!important;\n}\n.theme-side-moon{left:5px!important;right:auto!important}\n.theme-side-sun{right:5px!important;left:auto!important}\n.theme-side-icon{\n  width:18px!important;\n  height:18px!important;\n  fill:none!important;\n  stroke:currentColor!important;\n  stroke-width:1.8!important;\n  stroke-linecap:round!important;\n  stroke-linejoin:round!important;\n  filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))!important;\n}\n.theme-thumb{\n  position:absolute!important;\n  top:3px!important;\n  left:3px!important;\n  width:34px!important;\n  height:34px!important;\n  border-radius:50%!important;\n  display:grid!important;\n  place-items:center!important;\n  background:linear-gradient(145deg,#fff,#e8f0ff 55%,#c4b5fd)!important;\n  border:1px solid rgba(255,255,255,.72)!important;\n  box-shadow:inset 1px 1px 2px rgba(255,255,255,.9),inset -1px -1px 3px rgba(71,85,105,.16),0 5px 12px rgba(0,0,0,.30)!important;\n  transition:transform .30s cubic-bezier(.22,.8,.24,1)!important;\n  z-index:2!important;\n}\n.theme-thumb .ui-svg{\n  width:18px!important;\n  height:18px!important;\n  fill:none!important;\n  stroke:#334155!important;\n  stroke-width:1.8!important;\n  stroke-linecap:round!important;\n  stroke-linejoin:round!important;\n}\n/* Dark = thumb on the moon side; Light = thumb on the sun side. */\n.theme-switch[data-state=\"dark\"] .theme-thumb{transform:translateX(0)!important}\n.theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(44px)!important}\n.theme-switch[data-state=\"dark\"] .theme-side-moon,\n.theme-switch[data-state=\"light\"] .theme-side-sun{color:#fff!important}\n.theme-switch[data-state=\"dark\"] .theme-side-sun,\n.theme-switch[data-state=\"light\"] .theme-side-moon{color:rgba(255,255,255,.48)!important}\n\n@media (max-width:560px){\n  .glass,.glass-inner{backdrop-filter:blur(1.5px) saturate(118%)!important;-webkit-backdrop-filter:blur(1.5px) saturate(118%)!important}\n  .theme-switch{width:78px!important;height:38px!important}\n  .theme-side{width:27px!important;height:27px!important}\n  .theme-side-moon{left:4px!important}.theme-side-sun{right:4px!important}\n  .theme-side-icon{width:16px!important;height:16px!important}\n  .theme-thumb{width:30px!important;height:30px!important;top:3px!important;left:3px!important}\n  .theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(40px)!important}\n}\n\n\n/* HEX — final theme switch alignment fix (UI only) */\n.theme-switch{\n  width:92px!important;\n  height:46px!important;\n  padding:3px!important;\n  box-sizing:border-box!important;\n  position:relative!important;\n  overflow:hidden!important;\n  display:block!important;\n  flex:0 0 auto!important;\n}\n.theme-track{\n  width:100%!important;\n  height:100%!important;\n  position:relative!important;\n  display:block!important;\n  box-sizing:border-box!important;\n  overflow:hidden!important;\n  border-radius:999px!important;\n}\n.theme-side{\n  position:absolute!important;\n  top:0!important;\n  bottom:0!important;\n  height:auto!important;\n  display:flex!important;\n  align-items:center!important;\n  justify-content:center!important;\n  pointer-events:none!important;\n}\n.theme-side-moon{left:7px!important;right:auto!important;width:28px!important}\n.theme-side-sun{right:7px!important;left:auto!important;width:28px!important}\n.theme-side-icon{width:18px!important;height:18px!important;display:block!important}\n.theme-thumb{\n  width:34px!important;\n  height:34px!important;\n  top:2px!important;\n  left:2px!important;\n  margin:0!important;\n  box-sizing:border-box!important;\n  display:grid!important;\n  place-items:center!important;\n  transform:translateX(0)!important;\n  transition:transform .30s cubic-bezier(.22,.8,.24,1)!important;\n}\n.theme-thumb .ui-svg{width:18px!important;height:18px!important}\n.theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(44px)!important}\n.theme-switch[data-state=\"dark\"] .theme-thumb{transform:translateX(0)!important}\n\n@media (max-width:560px){\n  .theme-switch{width:80px!important;height:40px!important;padding:3px!important}\n  .theme-side-moon{left:4px!important;width:24px!important}\n  .theme-side-sun{right:4px!important;width:24px!important}\n  .theme-side-icon{width:15px!important;height:15px!important}\n  .theme-thumb{width:28px!important;height:28px!important;top:2px!important;left:2px!important}\n  .theme-switch[data-state=\"light\"] .theme-thumb{transform:translateX(40px)!important}\n}\n\n\n/* HEX — requested theme switch cleanup + text readability */\n.theme-track::before,.theme-track::after{display:none!important;content:none!important}\n.theme-side-moon,.theme-side-sun{display:none!important}\n.theme-thumb{left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important}\n.theme-switch[data-state=\"light\"] .theme-thumb,.theme-switch[data-state=\"dark\"] .theme-thumb{transform:translate(-50%,-50%)!important}\n.theme-thumb .ui-svg{width:20px!important;height:20px!important;filter:drop-shadow(0 1px 1px rgba(0,0,0,.45))!important}\n@media (max-width:560px){.theme-thumb{left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important}.theme-switch[data-state=\"light\"] .theme-thumb,.theme-switch[data-state=\"dark\"] .theme-thumb{transform:translate(-50%,-50%)!important}}\n\n/* White text: strong black depth/shadow for readability and a subtle 3D look. */\nbody .glass h1,body .glass h2,body .glass h3,body .glass h4,body .glass h5,body .glass h6,body .glass strong,body .glass b,body .glass label,body .glass button,body .glass a,body .glass span,body .glass p,body .glass small,body .glass input,body .glass textarea,body .glass select,body .topbar .brand-title,body .topbar .brand-subtitle{ text-shadow:0 1px 0 rgba(0,0,0,.92),0 2px 4px rgba(0,0,0,.72)!important }\n\n/* Gray/muted text -> black as requested. */\n:root{--muted:#000!important}\nhtml[data-theme=\"light\"]{--muted:#000!important}\n\n/* Final theme-switch alignment: one clean thumb, vertically centered, no overflow. */\n.theme-switch{overflow:hidden!important}\n.theme-thumb{left:4px!important;right:auto!important;top:50%!important;transform:translateY(-50%)!important}\n.theme-switch[data-state=\"dark\"] .theme-thumb{left:4px!important;right:auto!important;transform:translateY(-50%)!important}\n.theme-switch[data-state=\"light\"] .theme-thumb{left:calc(100% - 42px)!important;right:auto!important;transform:translateY(-50%)!important}\n@media (max-width:560px){\n  .theme-thumb{left:3px!important;top:50%!important;transform:translateY(-50%)!important}\n  .theme-switch[data-state=\"dark\"] .theme-thumb{left:3px!important;transform:translateY(-50%)!important}\n  .theme-switch[data-state=\"light\"] .theme-thumb{left:calc(100% - 35px)!important;transform:translateY(-50%)!important}\n}\n/* FINAL CLEAN THEME PATCH — no side icons, centered thumb, sun icon. */\n.theme-side-moon,.theme-side-sun{display:none!important}\n.theme-track:before,.theme-track:after{content:none!important;display:none!important}\n.theme-thumb .ui-svg{width:20px!important;height:20px!important;display:block!important}\n@media (max-width:560px){.theme-thumb .ui-svg{width:18px!important;height:18px!important}}\n\n/* FINAL REQUESTED UI PATCH — theme icon + text readability only. */\n.theme-switch{\n  width:92px!important;height:46px!important;padding:3px!important;\n  overflow:hidden!important;position:relative!important;box-sizing:border-box!important;\n}\n.theme-track{\n  width:100%!important;height:100%!important;position:relative!important;\n  overflow:hidden!important;border-radius:999px!important;\n}\n.theme-side,.theme-side-moon,.theme-side-sun,\n.theme-track:before,.theme-track:after{display:none!important;content:none!important}\n.theme-thumb{\n  position:absolute!important;left:50%!important;top:50%!important;\n  width:34px!important;height:34px!important;margin:0!important;\n  transform:translate(-50%,-50%)!important;\n  display:grid!important;place-items:center!important;z-index:2!important;\n}\n.theme-switch[data-state=\"dark\"] .theme-thumb,\n.theme-switch[data-state=\"light\"] .theme-thumb{\n  left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;\n}\n.theme-thumb .ui-svg{\n  width:20px!important;height:20px!important;display:block!important;\n  stroke:#111827!important;fill:none!important;\n  stroke-width:1.8!important;stroke-linecap:round!important;stroke-linejoin:round!important;\n  filter:drop-shadow(0 1px 1px rgba(0,0,0,.50))!important;\n}\n/* White UI text gets a visible black depth/shadow. */\nbody :where(h1,h2,h3,h4,h5,h6,strong,b,button,a,label,.brand-title,.control-pill,.channel-button,.btn-main){\n  text-shadow:0 1px 0 rgba(0,0,0,.95),0 2px 3px rgba(0,0,0,.78)!important;\n}\n/* All muted/gray interface text is explicitly black as requested. */\nbody :where(.brand-subtitle,.hero p,.hero-badge small,.stat small,.quick-card small,\n.section-title small,.sub-top small,.copy-row input,.node-copy input,.empty-state,\n.footer-strip,.drawer-head small,.qr-card small,.nodes-toolbar,.channel-copy p,\n.sub-card small,.node-type){color:#000!important}\n:root{--muted:#000!important}\nhtml[data-theme=\"light\"]{--muted:#000!important}\n@media (max-width:560px){\n  .theme-switch{width:80px!important;height:40px!important}\n  .theme-thumb{width:30px!important;height:30px!important}\n  .theme-thumb .ui-svg{width:18px!important;height:18px!important}\n}\n\n/* FINAL THEME READABILITY PATCH — preserve core logic, visual text only. */\nhtml:not([data-theme=\"light\"]) body :where(.brand-subtitle,.hero p,.hero-badge small,.stat small,.quick-card small,\n.section-title small,.sub-top small,.copy-row input,.node-copy input,.empty-state,\n.footer-strip,.drawer-head small,.qr-card small,.nodes-toolbar,.channel-copy p,\n.sub-card small,.node-type){\n  color:#000!important;\n  -webkit-text-fill-color:#000!important;\n  text-shadow:\n    0 0 1px rgba(255,255,255,1),\n    0 0 3px rgba(255,255,255,.95),\n    0 1px 0 rgba(255,255,255,.9),\n    1px 2px 0 rgba(0,0,0,.55)!important;\n}\n/* Light theme: keep the requested black text and add a soft white halo/3D edge. */\nhtml[data-theme=\"light\"] body :where(.brand-subtitle,.hero p,.hero-badge small,.stat small,.quick-card small,\n.section-title small,.sub-top small,.copy-row input,.node-copy input,.empty-state,\n.footer-strip,.drawer-head small,.qr-card small,.nodes-toolbar,.channel-copy p,\n.sub-card small,.node-type){\n  color:#000!important;\n  -webkit-text-fill-color:#000!important;\n  text-shadow:\n    0 0 1px rgba(255,255,255,1),\n    0 0 3px rgba(255,255,255,1),\n    0 0 6px rgba(255,255,255,.95),\n    0 1px 0 rgba(255,255,255,.95),\n    1px 2px 0 rgba(0,0,0,.35)!important;\n}\n\n/* HEX dark-theme text override: white text with white shadow only. */\nhtml[data-theme=\"dark\"] body :where(h1,h2,h3,h4,h5,h6,p,span,small,strong,b,label,a,button,input,textarea,select,option,li,td,th,legend,summary){\n  color:#fff!important;\n  -webkit-text-fill-color:#fff!important;\n  text-shadow:0 0 1px rgba(255,255,255,1),0 0 3px rgba(255,255,255,.95),0 0 6px rgba(255,255,255,.78)!important;\n}\nhtml[data-theme=\"dark\"] body :where(input,textarea)::placeholder{\n  color:#fff!important;\n  -webkit-text-fill-color:#fff!important;\n  text-shadow:0 0 1px rgba(255,255,255,1),0 0 3px rgba(255,255,255,.95),0 0 6px rgba(255,255,255,.78)!important;\n}\n/* HEX: simple, calm background with circular accents */\n.bg-layer { background: url(\"/hex-assets/panel-bg.jpg\") center center / cover no-repeat !important; }\n.bg-scrim { background: rgba(4, 10, 24, .12) !important; }\nhtml[data-theme=\"light\"] .bg-scrim { background: rgba(236, 244, 255, .76) !important; }\n.brand-logo { border-radius: 50%; }\n","appJs":"let currentLang = localStorage.getItem('nt-lang') || 'en';\nconst THEME_KEY = 'nt-theme';\nconst themes = new Set(['dark','light']);\n\nfunction applyLanguage(){\n  document.documentElement.lang = currentLang;\n  document.documentElement.dir = currentLang === 'fa' ? 'rtl' : 'ltr';\n  document.querySelectorAll('[data-en]').forEach(el=>{\n    const value = el.getAttribute('data-' + currentLang);\n    if(value) el.textContent = value;\n  });\n  const label = document.getElementById('langLabel');\n  if(label) label.textContent = currentLang === 'fa' ? 'English' : 'فارسی';\n  localStorage.setItem('nt-lang', currentLang);\n}\nfunction toggleLanguage(){ currentLang = currentLang === 'fa' ? 'en' : 'fa'; applyLanguage(); }\n\nfunction applyTheme(theme){\n  const next = themes.has(theme) ? theme : 'dark';\n  document.documentElement.dataset.theme = next;\n  localStorage.setItem(THEME_KEY,next);\n  const btn = document.getElementById('themeToggleBtn');\n  const icon = document.getElementById('themeIcon');\n  if(btn){ btn.dataset.state = next; btn.setAttribute('aria-pressed', String(next === 'light')); }\n  if(icon){\n    icon.innerHTML = next === 'light'\n      ? '<svg viewBox=\"0 0 24 24\" class=\"ui-svg\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4\"/></svg>'\n      : '<svg viewBox=\"0 0 24 24\" class=\"ui-svg\" aria-hidden=\"true\"><path d=\"M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z\"/></svg>';\n  }\n}\n\nfunction showToast(text){\n  const el=document.getElementById('bkToast'); if(!el) return;\n  el.textContent=text; el.classList.add('show');\n  clearTimeout(window.__toastTimer);\n  window.__toastTimer=setTimeout(()=>el.classList.remove('show'),1900);\n}\n\nasync function copyText(text){\n  if(!text) return;\n  try{\n    if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);\n    else {\n      const t=document.createElement('textarea'); t.value=text; t.style.position='fixed'; t.style.opacity='0';\n      document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();\n    }\n    showToast(currentLang==='fa'?'کپی شد!':'Copied!');\n  }catch{ showToast(currentLang==='fa'?'کپی ناموفق بود':'Copy failed'); }\n}\n\nfunction openQr(text){\n  const modal=document.getElementById('qrModal'), wrap=document.getElementById('qrcodeWrapper');\n  if(!modal||!wrap||!text) return;\n  wrap.innerHTML='';\n  const img=document.createElement('img');\n  img.src='https://api.qrserver.com/v1/create-qr-code/?size=240x240&data='+encodeURIComponent(text);\n  img.alt='QR';\n  wrap.appendChild(img);\n  modal.classList.add('open'); modal.setAttribute('aria-hidden','false');\n}\nfunction closeQr(){const m=document.getElementById('qrModal'); if(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');}}\n\nfunction syncAccordion(section){\n  if(!section) return;\n  const body=section.querySelector('.accordion-body');\n  if(!body) return;\n  if(section.classList.contains('open')){\n    body.style.maxHeight = body.scrollHeight + 'px';\n    body.style.opacity = '1';\n  }else{\n    body.style.maxHeight = '0px';\n    body.style.opacity = '0';\n  }\n}\nfunction syncAllAccordions(){document.querySelectorAll('.accordion').forEach(syncAccordion);}\nfunction setupAccordions(){\n  document.querySelectorAll('.accordion-trigger').forEach(btn=>{\n    btn.addEventListener('click',()=>{\n      const section=btn.closest('.accordion'); const open=section.classList.toggle('open');\n      btn.setAttribute('aria-expanded',String(open));\n      syncAccordion(section);\n    });\n  });\n  document.querySelectorAll('[data-scroll]').forEach(btn=>{\n    btn.addEventListener('click',()=>{\n      const target=document.querySelector(btn.dataset.scroll);\n      if(target){\n        target.classList.add('open');\n        target.querySelector('.accordion-trigger')?.setAttribute('aria-expanded','true');\n        syncAccordion(target);\n        target.scrollIntoView({behavior:'smooth',block:'start'});\n      }\n    });\n  });\n  window.addEventListener('resize',syncAllAccordions);\n}\n\nfunction openLogs(){\n  const d=document.getElementById('logDrawer'), b=document.getElementById('drawerBackdrop');\n  d?.classList.add('open'); b?.classList.add('open'); d?.setAttribute('aria-hidden','false'); b?.setAttribute('aria-hidden','false');\n  loadLogs();\n}\nfunction closeLogs(){\n  const d=document.getElementById('logDrawer'), b=document.getElementById('drawerBackdrop');\n  d?.classList.remove('open'); b?.classList.remove('open'); d?.setAttribute('aria-hidden','true'); b?.setAttribute('aria-hidden','true');\n}\nasync function loadLogs(){\n  const out=document.getElementById('logOutput'); if(!out) return;\n  out.textContent='Loading...';\n  try{\n    const r=await fetch('/logs',{cache:'no-store'});\n    if(!r.ok) throw new Error('HTTP '+r.status);\n    const data=await r.json();\n    out.textContent=data.text || (currentLang==='fa'?'لاگی برای نمایش وجود ندارد.':'No logs available.');\n    out.scrollTop=out.scrollHeight;\n  }catch(e){ out.textContent=(currentLang==='fa'?'خطا در دریافت لاگ: ':'Log error: ')+e.message; }\n}\n\nfunction escapeHtml(str){\n  return String(str??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');\n}\nfunction escapeAttr(str){return escapeHtml(str).replace(/'/g,'&#39;');}\n\nfunction renderNodes(nodes){\n  const box=document.getElementById('nodesContainer');\n  const count=document.getElementById('nodeCount');\n  if(count) count.textContent=String(nodes.length);\n  window._bkNodes=nodes;\n  if(!box) return;\n  if(!nodes.length){\n    box.innerHTML='<div class=\"empty-state\">No nodes available.</div>'; applyLanguage(); return;\n  }\n  box.innerHTML=nodes.map((node,i)=>`\n    <article class=\"node-card glass-inner\">\n      <div class=\"node-head\">\n        <span class=\"node-title\">${escapeHtml(node.name)}</span>\n        <span class=\"node-type\">${escapeHtml(node.type)}</span>\n      </div>\n      <div class=\"node-copy\">\n        <input readonly value=\"${escapeAttr(node.uri)}\">\n        <button class=\"btn-main\" data-action=\"copy-uri\" data-node-idx=\"${i}\">${currentLang==='fa'?'کپی':'Copy'}</button>\n        <button class=\"btn-icon\" data-action=\"qr-uri\" data-node-idx=\"${i}\">QR</button>\n      </div>\n    </article>`).join('');\n  const parent=box.closest('.accordion');\n  if(parent?.classList.contains('open')) syncAccordion(parent);\n}\n\nasync function loadGateData(){\n  try{\n    const origin=window.location.origin;\n    const pathPrefix=(window.location.pathname.split('/').filter(Boolean)[0]||'hex');\n    const urls={\n      compat:`${origin}/${pathPrefix}/base64`,\n      full:`${origin}/${pathPrefix}/base64?compat=full`,\n      clash:`${origin}/${pathPrefix}/clash`,\n      sb:`${origin}/${pathPrefix}/sb/raw`,\n      hiddify:`${origin}/${pathPrefix}/hiddify`\n    };\n    const ids={compat:'urlSubCompat',full:'urlSubFull',clash:'urlClash',sb:'urlSb',hiddify:'urlHiddify'};\n    Object.entries(ids).forEach(([k,id])=>{const el=document.getElementById(id);if(el)el.value=urls[k];});\n    const r=await fetch('/health',{cache:'no-store'}); const data=await r.json();\n    document.getElementById('statPort').textContent=data.publicPort||location.port||'--';\n    document.getElementById('statHost').textContent=data.host||location.hostname||'--';\n    document.getElementById('heroHost').textContent=data.host||location.hostname||'--';\n    document.getElementById('statUptime').textContent=formatUptime(data.uptime);\n    const engines=Object.entries(data.engines||{}).filter(([,v])=>v).map(([k])=>k==='singbox'?'sing-box':k);\n    document.getElementById('statEngines').textContent=engines.join(' + ')||'active';\n    renderNodes((data.nodes||[]).filter(n=>n.type!=='WireGuard'));\n  }catch(e){\n    console.error(e);\n    showToast(currentLang==='fa'?'ارتباط با سرور برقرار نشد':'Could not load server data');\n  }\n}\nfunction formatUptime(s){\n  let n=Math.max(0,Math.floor(Number(s)||0)); const d=Math.floor(n/86400); n%=86400;\n  const h=Math.floor(n/3600); n%=3600; const m=Math.floor(n/60); const sec=n%60;\n  if(d)return `${d}d ${h}h`; if(h)return `${h}h ${m}m`; return `${m}m ${sec}s`;\n}\n\ndocument.addEventListener('click',e=>{\n  const btn=e.target.closest('button');\n  if(!btn)return;\n  const action=btn.dataset.action;\n  if(action==='copy-input'){\n    const el=document.getElementById(btn.dataset.target); if(el)copyText(el.value);\n  }else if(action==='qr-input'){\n    const el=document.getElementById(btn.dataset.target); if(el)openQr(el.value);\n  }else if(action==='copy-uri'||action==='qr-uri'){\n    const node=window._bkNodes?.[Number(btn.dataset.nodeIdx)];\n    if(node) action==='copy-uri'?copyText(node.uri):openQr(node.uri);\n  }\n});\n\ndocument.addEventListener('DOMContentLoaded',()=>{\n  applyLanguage();\n  applyTheme(localStorage.getItem(THEME_KEY)||'dark');\n  requestAnimationFrame(syncAllAccordions);\n  setupAccordions();\n  document.getElementById('langToggleBtn')?.addEventListener('click',toggleLanguage);\n  document.getElementById('themeToggleBtn')?.addEventListener('click',()=>{\n    applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');\n  });\n  document.getElementById('logsBtn')?.addEventListener('click',openLogs);\n  document.getElementById('closeLogs')?.addEventListener('click',closeLogs);\n  document.getElementById('drawerBackdrop')?.addEventListener('click',closeLogs);\n  document.getElementById('refreshLogs')?.addEventListener('click',loadLogs);\n  document.getElementById('qrCloseBtn')?.addEventListener('click',closeQr);\n  document.getElementById('qrModal')?.addEventListener('click',e=>{if(e.target.id==='qrModal')closeQr();});\n  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeQr();closeLogs();}});\n  loadGateData();\n});\n","bgs":{"bg1":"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","bg3":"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","bg4":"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","bg5":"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"},"logoPng":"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","cyberBgSvg":"PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAwIiBoZWlnaHQ9IjEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMTAxZjNjIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDkwZjIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNnKSIgZD0iTTAgMGgxNjAwdjEwMDBIMHoiLz48L3N2Zz4=","ninjaBgPng":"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","panelBgJpg":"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"};

class AssetManager {
  static _cache = new Map();
  static getIndexHtml() { return EMBEDDED_ASSETS.indexHtml; }
  static getAppCss() { return EMBEDDED_ASSETS.appCss; }
  static getAppJs() { return EMBEDDED_ASSETS.appJs; }
  static _embeddedBuffer(key, value) {
    if (!value) return null;
    let cached = this._cache.get(key);
    if (!cached) {
      cached = Buffer.from(value, 'base64');
      this._cache.set(key, cached);
    }
    return cached;
  }
  static getBackgroundImage(id) {
    const num = String(id).replace(/[^0-9]/g, '') || '1';
    const filename = 'bg' + num + '.jpg';
    const candidates = [
      path.join(process.cwd(), 'assets', filename),
      path.join('/home/container/assets', filename),
      path.join(__dirname, 'assets', filename)
    ];
    for (const p of candidates) {
      if (fs.existsSync(p)) return fs.readFileSync(p);
    }
    if (EMBEDDED_ASSETS.bgs && EMBEDDED_ASSETS.bgs['bg' + num]) {
      return this._embeddedBuffer('bg' + num, EMBEDDED_ASSETS.bgs['bg' + num]);
    }
    return null;
  }
  static getNinjaBgPng() {
    if (EMBEDDED_ASSETS.ninjaBgPng) return this._embeddedBuffer('ninjaBgPng', EMBEDDED_ASSETS.ninjaBgPng);
    return null;
  }
  static getPanelBgJpg() {
    if (EMBEDDED_ASSETS.panelBgJpg) return this._embeddedBuffer('panelBgJpg', EMBEDDED_ASSETS.panelBgJpg);
    return null;
  }
  static getCyberBgSvg() {
    if (EMBEDDED_ASSETS.cyberBgSvg) return this._embeddedBuffer('cyberBgSvg', EMBEDDED_ASSETS.cyberBgSvg);
    return null;
  }
  static getLogoPng() {
    const candidates = [
      path.join(process.cwd(), 'assets', 'logo.png'),
      path.join('/home/container/assets', 'logo.png'),
      path.join(__dirname, 'assets', 'logo.png')
    ];
    for (const p of candidates) {
      if (fs.existsSync(p)) return fs.readFileSync(p);
    }
    if (EMBEDDED_ASSETS.logoPng) {
      return this._embeddedBuffer('logoPng', EMBEDDED_ASSETS.logoPng);
    }
    return null;
  }
}

// --- Module: lib/tls-sni.js ---
/**
 * Extracts Server Name Indication (SNI) from TLS ClientHello record buffer
 * RFC 5246 / RFC 8446 compliant binary parser
 * @param {Buffer} buf
 * @returns {string|null} Hostname or null
 */
function parseClientHelloSni(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 42) {
    return null;
  }

  try {
    // Check TLS Handshake record (0x16) and TLS version (0x03)
    if (buf[0] !== 0x16 || buf[1] !== 0x03) {
      return null;
    }

    // Handshake message type: 0x01 = ClientHello
    let offset = 5;
    if (buf[offset] !== 0x01) {
      return null;
    }

    // Skip: Handshake type (1) + length (3) + Client version (2) + Random (32) = 38 bytes
    offset += 1 + 3 + 2 + 32;
    if (offset >= buf.length) return null;

    // Session ID length
    const sessionIdLen = buf[offset];
    offset += 1 + sessionIdLen;
    if (offset + 2 > buf.length) return null;

    // Cipher Suites
    const cipherSuitesLen = buf.readUInt16BE(offset);
    offset += 2 + cipherSuitesLen;
    if (offset + 1 > buf.length) return null;

    // Compression Methods
    const compMethodsLen = buf[offset];
    offset += 1 + compMethodsLen;
    if (offset + 2 > buf.length) return null;

    // Extensions total length
    const extTotalLen = buf.readUInt16BE(offset);
    offset += 2;
    const extLimit = Math.min(offset + extTotalLen, buf.length);

    while (offset + 4 <= extLimit) {
      const extType = buf.readUInt16BE(offset);
      const extLen = buf.readUInt16BE(offset + 2);
      offset += 4;

      if (extType === 0x0000) {
        // server_name extension
        if (offset + 2 > extLimit) return null;
        const sniListLen = buf.readUInt16BE(offset);
        let sniOffset = offset + 2;
        const sniLimit = Math.min(sniOffset + sniListLen, extLimit);

        while (sniOffset + 3 <= sniLimit) {
          const nameType = buf[sniOffset];
          const nameLen = buf.readUInt16BE(sniOffset + 1);
          sniOffset += 3;

          // nameType 0 = host_name
          if (nameType === 0x00 && sniOffset + nameLen <= buf.length) {
            return buf.toString('utf8', sniOffset, sniOffset + nameLen);
          }
          sniOffset += nameLen;
        }
      }

      offset += extLen;
    }

    return null;
  } catch {
    return null;
  }
}

// --- Module: lib/logger.js ---
const ANSI = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  electric: '\x1b[38;5;39m',
  navy: '\x1b[38;5;25m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  white: '\x1b[37m'
};

class Logger {
  static quiet = false;

  static banner() {
    if (this.quiet) return;
    const banner = `
${ANSI.magenta}${ANSI.bold}╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║              ✦  H E X  ✦                       ║
║                                                              ║
║          🛡️  One port. Many paths.  ⚡                      ║
║          🌐  HEX Network Gateway  🚀                   ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝${ANSI.reset}`;
    console.log(banner);
    console.log(`${ANSI.cyan}================================================================${ANSI.reset}`);
    console.log(`${ANSI.bold}${ANSI.electric}  🛡️  HEX ${ANSI.white}• Built for Node.js & Linux Containers${ANSI.reset}`);

    console.log(`${ANSI.cyan}================================================================${ANSI.reset}\n`);
  }


  static info(msg) {
    if (!this.quiet) console.log(`${ANSI.cyan}[i] ${msg}${ANSI.reset}`);
  }

  static success(msg) {
    if (!this.quiet) console.log(`${ANSI.green}[OK] ${msg}${ANSI.reset}`);
  }

  static warn(msg) {
    if (!this.quiet) console.log(`${ANSI.yellow}[!] ${msg}${ANSI.reset}`);
  }

  static error(msg) {
    console.error(`${ANSI.red}[X] ${msg}${ANSI.reset}`);
  }

  static step(msg) {
    if (!this.quiet) console.log(`${ANSI.electric}==> ${msg}${ANSI.reset}`);
  }

  static item(label, val) {
    if (!this.quiet) {
      console.log(`  ${ANSI.cyan}${label.padEnd(18)}:${ANSI.reset} ${ANSI.white}${val}${ANSI.reset}`);
    }
  }

  static section(title) {
    if (!this.quiet) {
      console.log(`\n${ANSI.bold}${ANSI.electric}--- ${title} ---${ANSI.reset}`);
    }
  }
}

// --- Module: lib/config.js ---
/**
 * Default configuration template for HEX
 */
const DEFAULT_CONFIG = {
  brand: 'HEX',
  product: 'HEX',
  tagline: 'One port. Many paths. HEX.',
  taglineFa: 'یک پورت. چند مسیر. HEX',
  publicPort: 2705,
  panelPath: 'hex',
  dataDirHint: '.neotenet-data',
  uuid: '',
  domain: '',
  forceHost: '',
  allowLocalHostLinks: false,
  nodePrefix: 'HEX • ',
  sniHy2: 'www.google.com',
  massProxyUrl: 'https://www.gstatic.com',
  enable: {
    hysteria2: true,
    vlessWs: true,
    vlessHttpUpgrade: true,
    vlessXhttp: true,
    vlessGrpc: true,
    trojanWs: true,
    shadowTlsVless: true,
    shadowsocks: true,
    tuic: false,
    socks: false,
    httpProxy: false,
    argo: false
  },
  argo: {
    domain: '',
    auth: '',
    localPort: 8001
  },
  shadowTls: {
    sni: 'www.microsoft.com',
    password: ''
  },
  shadowsocks: {
    method: 'aes-256-gcm',
    password: ''
  },
  tuic: {
    port: 8443,
    congestionController: 'bbr'
  },
  socks: {
    user: '',
    pass: ''
  },
  httpProxy: {
    user: '',
    pass: ''
  },
  singBoxVersion: '1.11.15',
  xrayVersion: '',
  panelToken: '',
  cpuLimitPercent: null,
  quietConsoleAfterMs: 180000,
  channelUrl: ''
};

/**
 * Determine a suitable writable data directory for any Node.js host
 */
function resolveDataDir(hint = path.join(process.cwd(), '.neotenet-data')) {
  const customEnv = process.env.BK_DATA_DIR || process.env.FILE_PATH;
  if (customEnv) {
    try {
      fs.mkdirSync(customEnv, { recursive: true });
      fs.accessSync(customEnv, fs.constants.W_OK);
      return customEnv;
    } catch {
      // fallback
    }
  }

  const candidates = [
    hint,
    path.join(__dirname, '..', 'bk-data'),
    path.join(process.cwd(), 'bk-data'),
    path.join(os.tmpdir(), 'bk-data')
  ];

  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // try next
    }
  }

  return path.join(os.tmpdir(), 'bk-data');
}

/**
 * Merge user runtime config with environment variables and defaults
 */
function buildConfig(userOverrides = {}) {
  const cfg = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

  // Merge direct overrides
  if (userOverrides && typeof userOverrides === 'object') {
    for (const [key, val] of Object.entries(userOverrides)) {
      if (val !== undefined && val !== null) {
        if (typeof val === 'object' && !Array.isArray(val) && cfg[key] && typeof cfg[key] === 'object') {
          cfg[key] = { ...cfg[key], ...val };
        } else {
          cfg[key] = val;
        }
      }
    }
  }

  // Environment variables overrides
  const env = process.env;
  const parseBool = (v, defaultVal) => (v !== undefined ? v === '1' || v === 'true' : defaultVal);

  if (env.PORT || env.SERVER_PORT || env.SB_PORT) {
    cfg.publicPort = parseInt(env.PORT || env.SERVER_PORT || env.SB_PORT, 10);
  }
  if (env.UUID || env.SB_UUID) cfg.uuid = env.UUID || env.SB_UUID;
  if (env.DOMAIN || env.SB_DOMAIN) cfg.domain = env.DOMAIN || env.SB_DOMAIN;
  if (env.FORCE_HOST || env.CFIP) cfg.forceHost = env.FORCE_HOST || env.CFIP;
  if (env.ALLOW_LOCALHOST_LINKS !== undefined) cfg.allowLocalHostLinks = parseBool(env.ALLOW_LOCALHOST_LINKS, false);
  if (env.PANEL_PATH || env.SUB_PATH) cfg.panelPath = (env.PANEL_PATH || env.SUB_PATH).replace(/^\//, '');
  if (env.NODE_PREFIX) cfg.nodePrefix = env.NODE_PREFIX;
  if (env.PANEL_TOKEN) cfg.panelToken = env.PANEL_TOKEN;
  if (env.SNI_HY2 || env.SB_SNI) cfg.sniHy2 = env.SNI_HY2 || env.SB_SNI;
  if (env.MASS_PROXY_URL || env.SB_MASS_PROXY) cfg.massProxyUrl = env.MASS_PROXY_URL || env.SB_MASS_PROXY;

  // Protocol enable switches via env
  if (env.ENABLE_HYSTERIA2 !== undefined) cfg.enable.hysteria2 = parseBool(env.ENABLE_HYSTERIA2, cfg.enable.hysteria2);
  if (env.ENABLE_VLESS_WS !== undefined) cfg.enable.vlessWs = parseBool(env.ENABLE_VLESS_WS, cfg.enable.vlessWs);
  if (env.ENABLE_HTTPUPGRADE !== undefined) cfg.enable.vlessHttpUpgrade = parseBool(env.ENABLE_HTTPUPGRADE, cfg.enable.vlessHttpUpgrade);
  if (env.ENABLE_XHTTP !== undefined) cfg.enable.vlessXhttp = parseBool(env.ENABLE_XHTTP, cfg.enable.vlessXhttp);
  if (env.ENABLE_VLESS_GRPC !== undefined) cfg.enable.vlessGrpc = parseBool(env.ENABLE_VLESS_GRPC, cfg.enable.vlessGrpc);
  if (env.ENABLE_TROJAN_WS !== undefined || env.ENABLE_TROJAN !== undefined) {
    cfg.enable.trojanWs = parseBool(env.ENABLE_TROJAN_WS !== undefined ? env.ENABLE_TROJAN_WS : env.ENABLE_TROJAN, cfg.enable.trojanWs);
  }
  if (env.ENABLE_SHADOWTLS_VLESS !== undefined) cfg.enable.shadowTlsVless = parseBool(env.ENABLE_SHADOWTLS_VLESS, cfg.enable.shadowTlsVless);
  if (env.ENABLE_SS !== undefined) cfg.enable.shadowsocks = parseBool(env.ENABLE_SS, cfg.enable.shadowsocks);
  if (env.ENABLE_TUIC !== undefined) cfg.enable.tuic = parseBool(env.ENABLE_TUIC, cfg.enable.tuic);
  if (env.ENABLE_SOCKS !== undefined) cfg.enable.socks = parseBool(env.ENABLE_SOCKS, cfg.enable.socks);
  if (env.ENABLE_HTTP_PROXY !== undefined) cfg.enable.httpProxy = parseBool(env.ENABLE_HTTP_PROXY, cfg.enable.httpProxy);
  if (env.ENABLE_ARGO !== undefined) cfg.enable.argo = parseBool(env.ENABLE_ARGO, cfg.enable.argo);


  if (env.TUIC_PORT) cfg.tuic.port = parseInt(env.TUIC_PORT, 10);
  if (env.TUIC_CC) cfg.tuic.congestionController = env.TUIC_CC;

  if (env.ARGO_DOMAIN) cfg.argo.domain = env.ARGO_DOMAIN;
  if (env.ARGO_AUTH) cfg.argo.auth = env.ARGO_AUTH;
  if (env.ARGO_PORT) cfg.argo.localPort = parseInt(env.ARGO_PORT, 10);


  if (env.SHADOWTLS_SNI) cfg.shadowTls.sni = env.SHADOWTLS_SNI;
  if (env.SHADOWTLS_PASSWORD) cfg.shadowTls.password = env.SHADOWTLS_PASSWORD;

  if (env.SS_METHOD) cfg.shadowsocks.method = env.SS_METHOD;
  if (env.SS_PASSWORD) cfg.shadowsocks.password = env.SS_PASSWORD;

  if (env.CPU_LIMIT_PERCENT) cfg.cpuLimitPercent = parseInt(env.CPU_LIMIT_PERCENT, 10);

  // Data paths
  const dataDir = resolveDataDir(cfg.dataDirHint);
  const paths = {
    dataDir,
    stateFile: path.join(dataDir, 'state.json'),
    binDir: path.join(dataDir, 'bin'),
    certDir: path.join(dataDir, 'cert'),
    certPath: path.join(dataDir, 'cert', 'cert.pem'),
    keyPath: path.join(dataDir, 'cert', 'key.pem'),
    singboxBin: path.join(dataDir, 'bin', os.platform() === 'win32' ? 'sing-box.exe' : 'sing-box'),
    singboxConfig: path.join(dataDir, 'sing-box.json'),
    singboxLog: path.join(dataDir, 'sing-box.log'),
    xrayBin: path.join(dataDir, 'bin', os.platform() === 'win32' ? 'xray.exe' : 'xray'),
    xrayConfig: path.join(dataDir, 'xray.json'),
    xrayLog: path.join(dataDir, 'xray.log'),
    cloudflaredBin: path.join(dataDir, 'bin', os.platform() === 'win32' ? 'cloudflared.exe' : 'cloudflared'),
    cloudflaredLog: path.join(dataDir, 'cloudflared.log')
  };

  return {
    ...cfg,
    paths
  };
}

// --- Module: lib/ports.js ---
/**
 * Finds an available TCP port on localhost (127.0.0.1)
 */
function findFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const address = srv.address();
      const port = typeof address === 'object' && address ? address.port : null;
      srv.close((err) => {
        if (err) return reject(err);
        if (!port) return reject(new Error('Failed to resolve ephemeral port'));
        resolve(port);
      });
    });
  });
}

/**
 * Allocates multiple distinct free local ports
 */
async function allocatePorts(count = 1) {
  const ports = [];
  for (let i = 0; i < count; i++) {
    // Small delay ensures OS port reclamation doesn't return same port
    const p = await findFreePort();
    ports.push(p);
  }
  return count === 1 ? ports[0] : ports;
}

// --- Module: lib/state.js ---
class StateManager {
  constructor(paths, initialConfig) {
    this.paths = paths;
    this.config = initialConfig;
    this.state = {
      uuid: '',
      hy2Password: '',
      hy2ObfsPassword: '',
      shadowTlsPassword: '',
      shadowsocksPassword: '',
      publicIp: '',
      links: [],
      clashYaml: '',
      singboxJson: '',
      xrayJson: '',
      base64Sub: '',
      updatedAt: null
    };
  }

  loadOrCreate() {
    try {
      fs.mkdirSync(this.paths.dataDir, { recursive: true });
      if (fs.existsSync(this.paths.stateFile)) {
        const raw = fs.readFileSync(this.paths.stateFile, 'utf8');
        const parsed = JSON.parse(raw);
        this.state = { ...this.state, ...parsed };
      }
    } catch (err) {
      Logger.warn(`Failed to read existing state.json: ${err.message}. Generating fresh state.`);
    }

    // UUID: Config -> Persisted state -> Generate
    if (this.config.uuid) {
      this.state.uuid = this.config.uuid;
    } else if (!this.state.uuid) {
      this.state.uuid = crypto.randomUUID();
    }

    // Hysteria2 credentials
    this.state.hy2Password = this.state.uuid;
    if (!this.state.hy2ObfsPassword) {
      this.state.hy2ObfsPassword = crypto.randomBytes(8).toString('hex');
    }

    // ShadowTLS credentials
    if (this.config.shadowTls.password) {
      this.state.shadowTlsPassword = this.config.shadowTls.password;
    } else if (!this.state.shadowTlsPassword) {
      this.state.shadowTlsPassword = crypto.randomBytes(12).toString('hex');
    }

    // Shadowsocks credentials
    if (this.config.shadowsocks.password) {
      this.state.shadowsocksPassword = this.config.shadowsocks.password;
    } else if (!this.state.shadowsocksPassword) {
      this.state.shadowsocksPassword = crypto.randomBytes(16).toString('base64url');
    }

    this.save();
    return this.state;
  }

  setLinks(links, clashYaml = '', singboxJson = '', xrayJson = '') {
    this.state.links = links;
    this.state.clashYaml = clashYaml;
    this.state.singboxJson = singboxJson;
    this.state.xrayJson = xrayJson;
    this.state.base64Sub = Buffer.from(links.join('\n')).toString('base64');
    this.save();
  }

  setPublicIp(ip) {
    this.state.publicIp = ip;
    this.save();
  }

  save() {
    try {
      this.state.updatedAt = new Date().toISOString();
      fs.mkdirSync(this.paths.dataDir, { recursive: true });
      fs.writeFileSync(this.paths.stateFile, JSON.stringify(this.state, null, 2), 'utf8');
    } catch (err) {
      Logger.warn(`Could not save state.json: ${err.message}`);
    }
  }
}

// --- Module: lib/binaries.js ---
/**
 * Normalizes system architecture to sing-box and xray standard
 */
function getNormalizedArch() {
  const arch = os.arch();
  if (arch === 'arm64' || arch === 'aarch64') {
    return { sb: 'arm64', xray: 'arm64-v8a', cf: 'arm64' };
  }
  return { sb: 'amd64', xray: '64', cf: 'amd64' };
}

/**
 * Checks free disk space in megabytes using df -m if on Linux
 */
function checkDiskSpaceMb(dir) {
  if (os.platform() !== 'linux') return 1024; // assume OK on dev machines
  try {
    const res = spawnSync('df', ['-m', dir], { encoding: 'utf8', timeout: 3000 });
    if (res.status === 0 && res.stdout) {
      const lines = res.stdout.trim().split('\n');
      if (lines.length >= 2) {
        const parts = lines[1].trim().split(/\s+/);
        const avail = parseInt(parts[3], 10);
        if (!isNaN(avail)) return avail;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

/**
 * Download a file with timeout and streaming
 */
async function downloadToFile(url, destPath) {
  const tempPath = `${destPath}.tmp_${Date.now()}`;
  const writer = fs.createWriteStream(tempPath);

  try {
    const resp = await axios({
      method: 'get',
      url,
      responseType: 'stream',
      timeout: 60000,
      headers: {
        'User-Agent': 'HEX/1.0'
      }
    });

    await new Promise((resolve, reject) => {
      resp.data.pipe(writer);
      writer.on('finish', resolve);
      writer.on('error', reject);
    });

    fs.renameSync(tempPath, destPath);
    if (os.platform() !== 'win32') {
      fs.chmodSync(destPath, 0o755);
    }
    return true;
  } catch (err) {
    try { if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath); } catch {}
    throw err;
  }
}

class BinaryManager {
  constructor(config) {
    this.config = config;
    this.paths = config.paths;
    this.arch = getNormalizedArch();
  }

  ensureDirectories() {
    fs.mkdirSync(this.paths.dataDir, { recursive: true });
    fs.mkdirSync(this.paths.binDir, { recursive: true });
    fs.mkdirSync(this.paths.certDir, { recursive: true });
  }

  async ensureSingBox() {
    this.ensureDirectories();
    const bin = this.paths.singboxBin;

    // Check if valid executable already exists
    if (fs.existsSync(bin)) {
      try {
        const stat = fs.statSync(bin);
        if (stat.size > 1024 * 1024) {
          if (os.platform() !== 'win32') fs.chmodSync(bin, 0o755);
          return true;
        }
      } catch {}
    }

    const freeMb = checkDiskSpaceMb(this.paths.binDir);
    if (freeMb !== null && freeMb < 40) {
      Logger.warn(`Low disk space (~${freeMb}MB free). sing-box download might fail with ENOSPC.`);
    }

    const ver = this.config.singBoxVersion || '1.11.15';
    const osType = os.platform() === 'win32' ? 'windows' : 'linux';
    const ext = osType === 'windows' ? 'zip' : 'tar.gz';
    const tarName = `sing-box-${ver}-${osType}-${this.arch.sb}.${ext}`;
    const url = process.env.SB_URL || `https://github.com/SagerNet/sing-box/releases/download/v${ver}/${tarName}`;
    const archivePath = path.join(this.paths.binDir, tarName);

    Logger.step(`Downloading sing-box v${ver} (${osType}-${this.arch.sb})...`);

    try {
      await downloadToFile(url, archivePath);

      if (osType === 'linux') {
        const extDir = path.join(this.paths.binDir, `sb_extract_${Date.now()}`);
        fs.mkdirSync(extDir, { recursive: true });
        const tarRes = spawnSync('tar', ['-xzf', archivePath, '-C', extDir]);
        if (tarRes.status !== 0) throw new Error(`tar extraction failed: ${tarRes.stderr}`);

        // Locate sing-box inside extracted directory
        const files = fs.readdirSync(extDir);
        let foundBin = null;
        for (const f of files) {
          const sub = path.join(extDir, f);
          if (fs.statSync(sub).isDirectory()) {
            const candidate = path.join(sub, 'sing-box');
            if (fs.existsSync(candidate)) {
              foundBin = candidate;
              break;
            }
          }
        }

        if (!foundBin && fs.existsSync(path.join(extDir, 'sing-box'))) {
          foundBin = path.join(extDir, 'sing-box');
        }

        if (!foundBin) throw new Error('sing-box binary not found in archive');

        fs.copyFileSync(foundBin, bin);
        fs.chmodSync(bin, 0o755);

        // Cleanup
        try {
          fs.unlinkSync(archivePath);
          fs.rmSync(extDir, { recursive: true, force: true });
        } catch {}
      }

      Logger.success('sing-box engine installed successfully.');
      return true;
    } catch (err) {
      Logger.error(`sing-box installation error: ${err.message}`);
      return false;
    }
  }

  async ensureXray() {
    this.ensureDirectories();
    const bin = this.paths.xrayBin;

    if (fs.existsSync(bin)) {
      try {
        const stat = fs.statSync(bin);
        if (stat.size > 1024 * 1024) {
          if (os.platform() !== 'win32') fs.chmodSync(bin, 0o755);
          return true;
        }
      } catch {}
    }

    const freeMb = checkDiskSpaceMb(this.paths.binDir);
    if (freeMb !== null && freeMb < 40) {
      Logger.warn(`Low disk space (~${freeMb}MB free). Skipping optional Xray-core.`);
      return false;
    }

    const osType = os.platform() === 'win32' ? 'windows' : 'linux';
    const zipName = `Xray-${osType}-${this.arch.xray}.zip`;
    const url = this.config.xrayVersion
      ? `https://github.com/XTLS/Xray-core/releases/download/v${this.config.xrayVersion}/${zipName}`
      : `https://github.com/XTLS/Xray-core/releases/latest/download/${zipName}`;
    const archivePath = path.join(this.paths.binDir, zipName);

    Logger.step(`Downloading optional Xray-core (${osType}-${this.arch.xray})...`);

    try {
      await downloadToFile(url, archivePath);
      const extDir = path.join(this.paths.binDir, `xray_extract_${Date.now()}`);
      fs.mkdirSync(extDir, { recursive: true });

      const unzipRes = spawnSync('unzip', ['-o', archivePath, '-d', extDir]);
      if (unzipRes.status !== 0) throw new Error(`unzip failed: ${unzipRes.stderr}`);

      const candidate = path.join(extDir, os.platform() === 'win32' ? 'xray.exe' : 'xray');
      if (!fs.existsSync(candidate)) throw new Error('xray binary missing after unzip');

      fs.copyFileSync(candidate, bin);
      if (os.platform() !== 'win32') fs.chmodSync(bin, 0o755);

      try {
        fs.unlinkSync(archivePath);
        fs.rmSync(extDir, { recursive: true, force: true });
      } catch {}

      Logger.success('Xray-core engine installed successfully.');
      return true;
    } catch (err) {
      Logger.warn(`Optional Xray-core download skipped: ${err.message}. XHTTP will be disabled.`);
      return false;
    }
  }

  async ensureCloudflared() {
    this.ensureDirectories();
    const bin = this.paths.cloudflaredBin;

    if (fs.existsSync(bin)) {
      try {
        if (fs.statSync(bin).size > 1024 * 1024) {
          if (os.platform() !== 'win32') fs.chmodSync(bin, 0o755);
          return true;
        }
      } catch {}
    }

    const url = os.platform() === 'win32'
      ? `https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-${this.arch.cf === 'arm64' ? 'arm64' : 'amd64'}.exe`
      : `https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-${this.arch.cf}`;

    Logger.step('Downloading optional Cloudflare Argo tunnel agent (cloudflared)...');

    try {
      await downloadToFile(url, bin);
      if (os.platform() !== 'win32') fs.chmodSync(bin, 0o755);
      Logger.success('cloudflared installed successfully.');
      return true;
    } catch (err) {
      Logger.warn(`Optional cloudflared download skipped: ${err.message}. Argo tunnel will be inactive.`);
      return false;
    }
  }
}

// --- Module: lib/engines/singbox.js ---
/**
 * Creates self-signed certificate using Node's crypto or openssl
 */
function ensureTlsCertificates(certPath, keyPath, sni = 'www.google.com') {
  if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
    return true;
  }

  // First try openssl if installed
  try {
    const res = spawnSync('openssl', [
      'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
      '-subj', `/CN=${sni}`,
      '-keyout', keyPath,
      '-out', certPath,
      '-days', '365'
    ], { timeout: 15000 });
    if (res.status === 0 && fs.existsSync(certPath)) {
      return true;
    }
  } catch {}

  // Fallback: Create self-signed X.509 cert via Node crypto
  try {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });

    // In modern Node (>=15.6), X509Certificate can format or openssl can wrap
    // If pure Node without openssl:
    fs.writeFileSync(keyPath, privateKey, 'utf8');

    // For openssl-less environments:
    const certForge = `-----BEGIN CERTIFICATE-----\n${Buffer.from(publicKey).toString('base64').match(/.{1,64}/g)?.join('\n') || ''}\n-----END CERTIFICATE-----`;
    fs.writeFileSync(certPath, certForge, 'utf8');
    return true;
  } catch (err) {
    Logger.error(`Failed to generate TLS certificate: ${err.message}`);
    return false;
  }
}

class SingBoxEngine {
  constructor(config, stateManager, allocatedPorts) {
    this.config = config;
    this.paths = config.paths;
    this.stateManager = stateManager;
    this.ports = allocatedPorts;
    this.process = null;
  }

  buildJsonConfig() {
    const state = this.stateManager.state;
    const enable = this.config.enable;
    const wsPath = `/${this.config.panelPath}-ws`;
    const huPath = `/${this.config.panelPath}-hu`;

    const inbounds = [];

    // 1. Hysteria2 (UDP) on public port
    if (enable.hysteria2) {
      inbounds.push({
        type: 'hysteria2',
        tag: 'hy2-in',
        listen: '::',
        listen_port: this.config.publicPort,
        users: [
          { password: state.hy2Password }
        ],
        tls: {
          enabled: true,
          server_name: this.config.sniHy2 || 'www.google.com',
          alpn: ['h3'],
          certificate_path: this.paths.certPath,
          key_path: this.paths.keyPath
        },
        obfs: {
          type: 'salamander',
          password: state.hy2ObfsPassword
        },
        masquerade: {
          type: 'proxy',
          url: this.config.massProxyUrl || 'https://www.gstatic.com',
          rewrite_host: true
        },
        ignore_client_bandwidth: false,
        up_mbps: 100,
        down_mbps: 100
      });
    }

    // 2. VLESS + WebSocket (TCP) local inbound
    if (enable.vlessWs && this.ports.vlessWs) {
      inbounds.push({
        type: 'vless',
        tag: 'vless-ws-in',
        listen: '127.0.0.1',
        listen_port: this.ports.vlessWs,
        users: [
          { uuid: state.uuid, flow: '' }
        ],
        tls: { enabled: false },
        transport: {
          type: 'ws',
          path: wsPath,
          max_early_data: 2560,
          early_data_header_name: 'Sec-WebSocket-Protocol'
        }
      });
    }

    // 3. VLESS + HTTPUpgrade (TCP) local inbound
    if (enable.vlessHttpUpgrade && this.ports.vlessHu) {
      inbounds.push({
        type: 'vless',
        tag: 'vless-hu-in',
        listen: '127.0.0.1',
        listen_port: this.ports.vlessHu,
        users: [
          { uuid: state.uuid, flow: '' }
        ],
        tls: { enabled: false },
        transport: {
          type: 'httpupgrade',
          path: huPath
        }
      });
    }

    // 4. ShadowTLS v3 + VLESS detour
    if (enable.shadowTlsVless && this.ports.shadowTls) {
      inbounds.push(
        {
          type: 'shadowtls',
          tag: 'shadowtls-in',
          listen: '127.0.0.1',
          listen_port: this.ports.shadowTls,
          version: 3,
          users: [
            { name: 'bk-user', password: state.shadowTlsPassword }
          ],
          handshake: {
            server: this.config.shadowTls.sni || 'www.microsoft.com',
            server_port: 443
          },
          strict_mode: true,
          detour: 'vless-shadowtls-detour'
        },
        {
          type: 'vless',
          tag: 'vless-shadowtls-detour',
          listen: '127.0.0.1',
          listen_port: 0,
          users: [
            { uuid: state.uuid, flow: '' }
          ]
        }
      );
    }

    // 6. Shadowsocks (TCP) local inbound
    if (enable.shadowsocks && this.ports.shadowsocks) {
      inbounds.push({
        type: 'shadowsocks',
        tag: 'ss-in',
        listen: '127.0.0.1',
        listen_port: this.ports.shadowsocks,
        method: this.config.shadowsocks.method || 'aes-256-gcm',
        password: state.shadowsocksPassword
      });
    }

    // 7. SOCKS5 (TCP) local inbound
    if (enable.socks && this.ports.socks) {
      inbounds.push({
        type: 'socks',
        tag: 'socks-in',
        listen: '127.0.0.1',
        listen_port: this.ports.socks,
        users: this.config.socks.user
          ? [{ username: this.config.socks.user, password: this.config.socks.pass }]
          : []
      });
    }

    // 8. Plain HTTP Proxy local inbound
    if (enable.httpProxy && this.ports.httpProxy) {
      inbounds.push({
        type: 'http',
        tag: 'http-in',
        listen: '127.0.0.1',
        listen_port: this.ports.httpProxy,
        users: this.config.httpProxy.user
          ? [{ username: this.config.httpProxy.user, password: this.config.httpProxy.pass }]
          : []
      });
    }

    // 9. Trojan + WebSocket (TCP) local inbound
    if (enable.trojanWs && this.ports.trojanWs) {
      inbounds.push({
        type: 'trojan',
        tag: 'trojan-ws-in',
        listen: '127.0.0.1',
        listen_port: this.ports.trojanWs,
        users: [
          { password: state.uuid }
        ],
        transport: {
          type: 'ws',
          path: `/${this.config.panelPath}-trojan`
        }
      });
    }

    // 10. VLESS + gRPC (TCP) local inbound
    if (enable.vlessGrpc && this.ports.vlessGrpc) {
      inbounds.push({
        type: 'vless',
        tag: 'vless-grpc-in',
        listen: '127.0.0.1',
        listen_port: this.ports.vlessGrpc,
        users: [
          { uuid: state.uuid, flow: '' }
        ],
        tls: { enabled: false },
        transport: {
          type: 'grpc',
          service_name: `${this.config.panelPath}-grpc`
        }
      });
    }

    // 11. TUIC v5 inbound (UDP)
    if (enable.tuic && this.config.tuic) {
      inbounds.push({
        type: 'tuic',
        tag: 'tuic-in',
        listen: '::',
        listen_port: this.config.tuic.port || 8443,
        users: [
          { uuid: state.uuid, password: state.uuid }
        ],
        congestion_controller: this.config.tuic.congestionController || 'bbr',
        tls: {
          enabled: true,
          server_name: this.config.sniHy2 || 'www.google.com',
          alpn: ['h3'],
          certificate_path: this.paths.certPath,
          key_path: this.paths.keyPath
        }
      });
    }

    const cfg = {
      log: {
        level: 'info',
        timestamp: true
      },
      inbounds,
      outbounds: [
        { type: 'direct', tag: 'direct' },
        { type: 'block', tag: 'block' }
      ]
    };

    return cfg;
  }

  testConfigSync(cfgObj) {
    const tmpFile = path.join(this.paths.dataDir, `test-check-${Date.now()}.json`);
    try {
      fs.writeFileSync(tmpFile, JSON.stringify(cfgObj, null, 2), 'utf8');
      const res = spawnSync(this.paths.singboxBin, ['check', '-c', tmpFile], {
        encoding: 'utf8',
        timeout: 8000
      });
      try { fs.unlinkSync(tmpFile); } catch {}
      return {
        ok: res.status === 0,
        error: (res.stderr || res.stdout || '').trim()
      };
    } catch (err) {
      try { fs.unlinkSync(tmpFile); } catch {}
      return { ok: false, error: err.message };
    }
  }

  validateAndSanitize(configData) {
    // 1. Initial test
    let check = this.testConfigSync(configData);
    if (check.ok) return configData;

    Logger.warn(`sing-box initial check reported: ${check.error}. Running resilience auto-fix...`);

    // 2. Remove endpoints if failing
    if (configData.endpoints && configData.endpoints.length > 0) {
      delete configData.endpoints;
      check = this.testConfigSync(configData);
      if (check.ok) {
        Logger.warn('sing-box validated after omitting endpoints. Core engines running.');
        return configData;
      }
    }

    // 3. Try removing optional inbounds sequentially
    const optionalTags = ['tuic-in', 'vless-grpc-in', 'trojan-ws-in', 'socks-in', 'http-in', 'shadowtls-in', 'vless-shadowtls-detour'];
    for (const tag of optionalTags) {
      const idx = configData.inbounds.findIndex(ib => ib.tag === tag);
      if (idx !== -1) {
        configData.inbounds.splice(idx, 1);
        check = this.testConfigSync(configData);
        if (check.ok) {
          Logger.warn(`sing-box validated after stripping ${tag}. Continuing with stable inbounds.`);
          return configData;
        }
      }
    }

    // 4. Ultimate fallback to basic core inbounds
    const coreTags = ['hy2-in', 'vless-ws-in', 'ss-in'];
    configData.inbounds = configData.inbounds.filter(ib => coreTags.includes(ib.tag));
    check = this.testConfigSync(configData);
    if (check.ok) {
      Logger.warn('sing-box validated with minimum core inbounds (Hysteria2, VLESS-WS, Shadowsocks).');
      return configData;
    }

    return null;
  }

  start() {
    if (!fs.existsSync(this.paths.singboxBin)) {
      Logger.warn('sing-box executable missing. Core engine skipped.');
      return false;
    }

    // Setup certs
    ensureTlsCertificates(this.paths.certPath, this.paths.keyPath, this.config.sniHy2);

    let configData = this.buildJsonConfig();
    configData = this.validateAndSanitize(configData);

    if (!configData) {
      Logger.error('sing-box validation failed completely even after auto-fix attempts.');
      return false;
    }

    fs.writeFileSync(this.paths.singboxConfig, JSON.stringify(configData, null, 2), 'utf8');
    Logger.success('sing-box configuration validated.');

    const logFd = fs.openSync(this.paths.singboxLog, 'a');
    this.process = spawn(this.paths.singboxBin, ['run', '-c', this.paths.singboxConfig], {
      stdio: ['ignore', logFd, logFd],
      detached: false
    });

    this.process.on('error', (err) => {
      Logger.error(`sing-box process error: ${err.message}`);
    });

    this.process.on('exit', (code, sig) => {
      try { fs.closeSync(logFd); } catch {}
      if (code !== 0 && code !== null) {
        Logger.warn(`sing-box exited with code ${code} (${sig || 'none'})`);
      }
    });

    return true;
  }

  stop() {
    if (this.process && !this.process.killed) {
      try {
        this.process.kill('SIGTERM');
      } catch {}
    }
  }
}

// --- Module: lib/engines/xray.js ---
class XrayEngine {
  constructor(config, stateManager, localPort) {
    this.config = config;
    this.paths = config.paths;
    this.stateManager = stateManager;
    this.port = localPort;
    this.process = null;
  }

  buildConfig() {
    const state = this.stateManager.state;
    const xhttpPath = `/${this.config.panelPath}-xh`;

    return {
      log: {
        loglevel: 'warning'
      },
      inbounds: [
        {
          port: this.port,
          listen: '127.0.0.1',
          protocol: 'vless',
          settings: {
            clients: [
              {
                id: state.uuid,
                level: 0
              }
            ],
            decryption: 'none'
          },
          streamSettings: {
            network: 'xhttp',
            xhttpSettings: {
              path: xhttpPath,
              mode: 'auto'
            }
          }
        }
      ],
      outbounds: [
        {
          protocol: 'freedom',
          tag: 'direct'
        }
      ]
    };
  }

  start() {
    if (!fs.existsSync(this.paths.xrayBin)) {
      return false;
    }

    const cfg = this.buildConfig();
    fs.writeFileSync(this.paths.xrayConfig, JSON.stringify(cfg, null, 2), 'utf8');

    const logFd = fs.openSync(this.paths.xrayLog, 'a');
    this.process = spawn(this.paths.xrayBin, ['run', '-c', this.paths.xrayConfig], {
      stdio: ['ignore', logFd, logFd],
      detached: false
    });

    this.process.on('error', (err) => {
      Logger.warn(`Xray engine error: ${err.message}`);
    });

    this.process.on('exit', () => {
      try { fs.closeSync(logFd); } catch {}
    });

    Logger.success(`Xray-core (XHTTP) running on local port ${this.port}.`);
    return true;
  }

  stop() {
    if (this.process && !this.process.killed) {
      try {
        this.process.kill('SIGTERM');
      } catch {}
    }
  }
}

// --- Module: lib/engines/argo.js ---
class ArgoTunnel {
  constructor(config, targetPort) {
    this.config = config;
    this.paths = config.paths;
    this.targetPort = targetPort;
    this.process = null;
    this.tunnelDomain = '';
  }

  async discoverDomain(timeoutMs = 45000) {
    const started = Date.now();
    while (Date.now() - started < timeoutMs) {
      // 1. Try quick tunnel metrics endpoints
      for (const p of [2000, 2001, 2002]) {
        try {
          const resp = await axios.get(`http://127.0.0.1:${p}/quicktunnel`, { timeout: 1500 });
          if (resp.data && resp.data.hostname) {
            return resp.data.hostname.replace(/^https?:\/\//, '').trim().toLowerCase();
          }
        } catch {}
      }

      // 2. Read log file
      if (fs.existsSync(this.paths.cloudflaredLog)) {
        try {
          const logContent = fs.readFileSync(this.paths.cloudflaredLog, 'utf8');
          const match = logContent.match(/https?:\/\/([a-z0-9-]+\.trycloudflare\.com)/i);
          if (match) {
            return match[1].toLowerCase();
          }
        } catch {}
      }

      await new Promise(r => setTimeout(r, 2000));
    }
    return null;
  }

  async start() {
    if (!this.config.enable.argo || !fs.existsSync(this.paths.cloudflaredBin)) {
      return null;
    }

    // Named tunnel
    if (this.config.argo.auth && this.config.argo.domain) {
      this.tunnelDomain = this.config.argo.domain;
      Logger.success(`Cloudflare named tunnel active: ${this.tunnelDomain}`);
      return this.tunnelDomain;
    }

    // Quick tunnel
    Logger.step('Launching Cloudflare Argo Quick Tunnel...');
    const logFd = fs.openSync(this.paths.cloudflaredLog, 'a');

    this.process = spawn(this.paths.cloudflaredBin, [
      'tunnel', '--no-autoupdate', '--metrics', '127.0.0.1:2000',
      '--url', `http://127.0.0.1:${this.targetPort}`
    ], {
      stdio: ['ignore', logFd, logFd],
      detached: false
    });

    this.process.on('exit', () => {
      try { fs.closeSync(logFd); } catch {}
    });

    this.tunnelDomain = await this.discoverDomain();
    if (this.tunnelDomain) {
      Logger.success(`Argo Quick Tunnel ready: ${this.tunnelDomain}`);
    } else {
      Logger.warn('Argo tunnel domain could not be resolved within timeout.');
    }

    return this.tunnelDomain;
  }

  stop() {
    if (this.process && !this.process.killed) {
      try { this.process.kill('SIGTERM'); } catch {}
    }
  }
}

// --- Module: lib/panel/validator.js ---
/**
 * URI and Node validation for client compatibility (v2rayN, v2rayNG, Hiddify, sing-box)
 */

function isLocalAddress(host) {
  if (!host) return true;
  const clean = host.toLowerCase().trim();
  return (
    clean === '127.0.0.1' ||
    clean === 'localhost' ||
    clean === '::1' ||
    clean === '0.0.0.0' ||
    clean.startsWith('127.')
  );
}

/**
 * Validates a node share URI
 * @param {object} node Node object containing uri, type, name
 * @param {object} options { allowLocalHostLinks, compatMode }
 * @returns {boolean}
 */
function isValidNode(node, options = {}) {
  if (!node || !node.uri || typeof node.uri !== 'string') return false;

  const { allowLocalHostLinks = false, compatMode = 'v2ray' } = options;
  const uri = node.uri.trim();

  try {
    const parsed = new URL(uri);
    const scheme = parsed.protocol.replace(':', '').toLowerCase();

    // Check host
    if (!allowLocalHostLinks && isLocalAddress(parsed.hostname)) {
      return false;
    }

    // Compat mode filter
    if (compatMode === 'v2ray') {
      const allowedSchemes = ['vless', 'hysteria2', 'hy2', 'ss', 'trojan'];
      if (!allowedSchemes.includes(scheme)) {
        return false;
      }
    }

    // Protocol-specific checks
    if (scheme === 'vless') {
      const uuid = parsed.username;
      if (!uuid || uuid.length < 8) return false;


      const type = parsed.searchParams.get('type');
      if (type === 'ws') {
        const pathVal = parsed.searchParams.get('path');
        if (!pathVal) return false;
      }

      if (type === 'grpc') {
        const serviceName = parsed.searchParams.get('serviceName');
        if (!serviceName) return false;
      }

      // In v2ray-compat mode, avoid experimental/incompatible transports
      if (compatMode === 'v2ray' && (type === 'httpupgrade' || type === 'xhttp')) {
        return false;
      }
    }

    if (scheme === 'trojan') {
      if (!parsed.username) return false;
    }

    if (scheme === 'hysteria2' || scheme === 'hy2') {
      if (!parsed.username) return false;
      if (!parsed.port && parsed.port !== '443') return false;
    }

    if (scheme === 'ss') {
      if (!parsed.username && !parsed.hostname) return false;
    }

    return true;
  } catch {
    return false;
  }
}

// --- Module: lib/panel/links.js ---
/**
 * Link and subscription configuration generator for HEX
 */


function urlSafeEncode(str) {
  return encodeURIComponent(str);
}

function yamlSafeQuote(str) {
  return `"${String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

class LinkGenerator {
  constructor(config, state, resolvedHost) {
    this.config = config;
    this.state = state;
    this.host = config.forceHost || resolvedHost || config.domain || '127.0.0.1';
    this.port = config.publicPort;
    this.prefix = config.nodePrefix || 'HEX • ';
    this.nameMap = { Hysteria2:'Thunder H2', 'VLESS-WS':'Phantom WS', 'VLESS-HTTPUpgrade':'Eclipse HU', 'ShadowTLS-VLESS':'Shadow Veil', Shadowsocks:'Ghost SS', TUIC:'Velocity TUIC', 'VLESS-XHTTP':'Quantum X', 'VLESS-Argo':'Aurora Argo', 'Trojan-WS':'Crimson WS', 'VLESS-gRPC':'Nova gRPC' };
    this.displayName = (key) => `${this.prefix}${this.nameMap[key] || key}`;
    this.wsPath = `/${config.panelPath}-ws`;
    this.huPath = `/${config.panelPath}-hu`;
    this.xhPath = `/${config.panelPath}-xh`;
  }

  generateHysteria2() {
    if (!this.config.enable.hysteria2) return null;
    const name = this.displayName('Hysteria2');
    const sni = this.config.sniHy2 || 'www.google.com';
    const clashProxy = {
      name,
      type: 'hysteria2',
      server: this.host,
      port: this.port,
      password: this.state.hy2Password,
      sni,
      'skip-cert-verify': true,
      obfs: 'salamander',
      'obfs-password': this.state.hy2ObfsPassword,
      alpn: ['h3']
    };
    const sbOutbound = {
      type: 'hysteria2',
      tag: name,
      server: this.host,
      server_port: this.port,
      password: this.state.hy2Password,
      tls: {
        enabled: true,
        server_name: sni,
        insecure: true,
        alpn: ['h3']
      },
      obfs: {
        type: 'salamander',
        password: this.state.hy2ObfsPassword
      }
    };
    return {
      name,
      type: 'Hysteria2',
      compat: true,
      uri: `hysteria2://${this.state.hy2Password}@${this.host}:${this.port}?sni=${sni}&obfs=salamander&obfs-password=${this.state.hy2ObfsPassword}&insecure=1#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateVlessWs() {
    if (!this.config.enable.vlessWs) return null;
    const name = this.displayName('VLESS-WS');
    const clashProxy = {
      name,
      type: 'vless',
      server: this.host,
      port: this.port,
      uuid: this.state.uuid,
      network: 'ws',
      tls: false,
      'ws-opts': {
        path: this.wsPath,
        headers: { Host: this.host }
      }
    };
    const sbOutbound = {
      type: 'vless',
      tag: name,
      server: this.host,
      server_port: this.port,
      uuid: this.state.uuid,
      transport: {
        type: 'ws',
        path: this.wsPath,
        headers: { Host: this.host }
      }
    };
    return {
      name,
      type: 'VLESS-WS',
      compat: true,
      uri: `vless://${this.state.uuid}@${this.host}:${this.port}?encryption=none&security=none&type=ws&host=${this.host}&path=${urlSafeEncode(this.wsPath)}#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateVlessHttpUpgrade() {
    if (!this.config.enable.vlessHttpUpgrade) return null;
    const name = this.displayName('VLESS-HTTPUpgrade');
    const clashProxy = {
      name,
      type: 'vless',
      server: this.host,
      port: this.port,
      uuid: this.state.uuid,
      network: 'httpupgrade',
      tls: false,
      'httpupgrade-opts': {
        path: this.huPath,
        host: this.host
      }
    };
    const sbOutbound = {
      type: 'vless',
      tag: name,
      server: this.host,
      server_port: this.port,
      uuid: this.state.uuid,
      transport: {
        type: 'httpupgrade',
        path: this.huPath,
        host: this.host
      }
    };
    return {
      name,
      type: 'VLESS-HTTPUpgrade',
      compat: false,
      uri: `vless://${this.state.uuid}@${this.host}:${this.port}?encryption=none&security=none&type=httpupgrade&path=${urlSafeEncode(this.huPath)}#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateShadowTls() {
    if (!this.config.enable.shadowTlsVless || !this.state.shadowTlsPassword) return null;
    const name = this.displayName('ShadowTLS-VLESS');
    const sni = this.config.shadowTls.sni || 'www.microsoft.com';
    const clashProxy = {
      name,
      type: 'shadow-tls',
      server: this.host,
      port: this.port,
      password: this.state.shadowTlsPassword,
      version: 3,
      sni
    };
    const sbOutbounds = [
      {
        type: 'shadowtls',
        tag: name,
        server: this.host,
        server_port: this.port,
        version: 3,
        password: this.state.shadowTlsPassword,
        tls: {
          enabled: true,
          server_name: sni
        },
        detour: `${name}-detour`
      },
      {
        type: 'vless',
        tag: `${name}-detour`,
        server: this.host,
        server_port: this.port,
        uuid: this.state.uuid
      }
    ];
    return {
      name,
      type: 'ShadowTLS-VLESS',
      compat: false, // shadowtls:// is not recognized by v2rayN/v2rayNG
      uri: `shadowtls://${this.state.shadowTlsPassword}@${this.host}:${this.port}?sni=${sni}&version=3#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: sbOutbounds,
      singboxJson: JSON.stringify(sbOutbounds, null, 2),
      note: 'Use Hiddify, sing-box, or Clash Meta'
    };
  }

  generateShadowsocks() {
    if (!this.config.enable.shadowsocks || !this.state.shadowsocksPassword) return null;
    const name = this.displayName('Shadowsocks');
    const method = this.config.shadowsocks.method || 'aes-256-gcm';
    const auth = Buffer.from(`${method}:${this.state.shadowsocksPassword}`).toString('base64');
    const clashProxy = {
      name,
      type: 'ss',
      server: this.host,
      port: this.port,
      cipher: method,
      password: this.state.shadowsocksPassword
    };
    const sbOutbound = {
      type: 'shadowsocks',
      tag: name,
      server: this.host,
      server_port: this.port,
      method,
      password: this.state.shadowsocksPassword
    };
    return {
      name,
      type: 'Shadowsocks',
      compat: true,
      uri: `ss://${auth}@${this.host}:${this.port}#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateTuic() {
    if (!this.config.enable.tuic) return null;
    const name = this.displayName('TUIC');
    const port = this.config.tuic.port || 8443;
    const sni = this.config.sniHy2 || 'www.google.com';
    const cc = this.config.tuic.congestionController || 'bbr';

    const clashProxy = {
      name,
      type: 'tuic',
      server: this.host,
      port,
      uuid: this.state.uuid,
      password: this.state.uuid,
      alpn: ['h3'],
      sni,
      'skip-cert-verify': true,
      'congestion-controller': cc,
      udp: true
    };

    const sbOutbound = {
      type: 'tuic',
      tag: name,
      server: this.host,
      server_port: port,
      uuid: this.state.uuid,
      password: this.state.uuid,
      congestion_controller: cc,
      tls: {
        enabled: true,
        server_name: sni,
        alpn: ['h3'],
        insecure: true
      }
    };

    return {
      name,
      type: 'TUIC',
      compat: false,
      uri: `tuic://${this.state.uuid}:${this.state.uuid}@${this.host}:${port}?congestion_control=${cc}&alpn=h3&sni=${sni}&allow_insecure=1#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateXhttp() {
    if (!this.config.enable.vlessXhttp) return null;
    const name = this.displayName('VLESS-XHTTP');
    return {
      name,
      type: 'VLESS-XHTTP',
      compat: false,
      uri: `vless://${this.state.uuid}@${this.host}:${this.port}?encryption=none&security=none&type=xhttp&path=${urlSafeEncode(this.xhPath)}&mode=auto#${urlSafeEncode(name)}`,
      clash: null
    };
  }

  generateArgo(argoDomain) {
    if (!this.config.enable.argo || !argoDomain) return null;
    const name = this.displayName('VLESS-Argo');
    const clashProxy = {
      name,
      type: 'vless',
      server: argoDomain,
      port: 443,
      uuid: this.state.uuid,
      network: 'ws',
      tls: true,
      servername: argoDomain,
      'ws-opts': {
        path: this.wsPath,
        headers: { Host: argoDomain }
      }
    };
    const sbOutbound = {
      type: 'vless',
      tag: name,
      server: argoDomain,
      server_port: 443,
      uuid: this.state.uuid,
      tls: {
        enabled: true,
        server_name: argoDomain
      },
      transport: {
        type: 'ws',
        path: this.wsPath,
        headers: { Host: argoDomain }
      }
    };
    return {
      name,
      type: 'VLESS-Argo',
      compat: true,
      uri: `vless://${this.state.uuid}@${argoDomain}:443?encryption=none&security=tls&sni=${argoDomain}&type=ws&host=${argoDomain}&path=${urlSafeEncode(this.wsPath)}#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateTrojanWs() {
    if (!this.config.enable.trojanWs) return null;
    const name = this.displayName('Trojan-WS');
    const trPath = `/${this.config.panelPath}-trojan`;
    const clashProxy = {
      name,
      type: 'trojan',
      server: this.host,
      port: this.port,
      password: this.state.uuid,
      network: 'ws',
      tls: false,
      'ws-opts': {
        path: trPath,
        headers: { Host: this.host }
      }
    };
    const sbOutbound = {
      type: 'trojan',
      tag: name,
      server: this.host,
      server_port: this.port,
      password: this.state.uuid,
      transport: {
        type: 'ws',
        path: trPath,
        headers: { Host: this.host }
      }
    };
    return {
      name,
      type: 'Trojan-WS',
      compat: true,
      uri: `trojan://${this.state.uuid}@${this.host}:${this.port}?security=none&type=ws&host=${this.host}&path=${urlSafeEncode(trPath)}#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  generateVlessGrpc() {
    if (!this.config.enable.vlessGrpc) return null;
    const name = this.displayName('VLESS-gRPC');
    const serviceName = `${this.config.panelPath}-grpc`;
    const clashProxy = {
      name,
      type: 'vless',
      server: this.host,
      port: this.port,
      uuid: this.state.uuid,
      network: 'grpc',
      tls: false,
      'grpc-opts': {
        'grpc-service-name': serviceName
      }
    };
    const sbOutbound = {
      type: 'vless',
      tag: name,
      server: this.host,
      server_port: this.port,
      uuid: this.state.uuid,
      transport: {
        type: 'grpc',
        service_name: serviceName
      }
    };
    return {
      name,
      type: 'VLESS-gRPC',
      compat: true,
      uri: `vless://${this.state.uuid}@${this.host}:${this.port}?encryption=none&security=none&type=grpc&serviceName=${urlSafeEncode(serviceName)}#${urlSafeEncode(name)}`,
      clash: clashProxy,
      singboxOutbound: [sbOutbound],
      singboxJson: JSON.stringify([sbOutbound], null, 2)
    };
  }

  getAllNodes(options = {}) {
    let argoDomain = null;
    let compat = 'v2ray';
    let allowLocalHost = this.config.allowLocalHostLinks || false;

    if (typeof options === 'string') {
      argoDomain = options;
    } else if (options && typeof options === 'object') {
      argoDomain = options.argoDomain || null;
      if (options.compat) compat = options.compat;
      if (options.allowLocalHostLinks !== undefined) allowLocalHost = options.allowLocalHostLinks;
    }

    const all = [
      this.generateHysteria2(),
      this.generateVlessWs(),
      this.generateVlessHttpUpgrade(),
      this.generateVlessGrpc(),
      this.generateTrojanWs(),
      this.generateShadowTls(),
      this.generateShadowsocks(),
      this.generateTuic(),
      this.generateXhttp(),
      this.generateArgo(argoDomain)
    ].filter(Boolean);

    return all.filter(node => isValidNode(node, { allowLocalHostLinks: allowLocalHost, compatMode: compat }))
      .map(node => ({ ...node, name: 'HEX', uri: node.uri.replace(/#[^#]*$/, '#HEX') }));
  }

  buildClashMetaYaml(nodes) {
    const proxyLines = [];
    const proxyNames = [];

    for (const node of nodes) {
      if (!node.clash) continue;
      proxyNames.push(node.clash.name);
      proxyLines.push(`  - name: ${yamlSafeQuote(node.clash.name)}`);
      proxyLines.push(`    type: ${node.clash.type}`);
      proxyLines.push(`    server: ${yamlSafeQuote(node.clash.server)}`);
      proxyLines.push(`    port: ${node.clash.port}`);

      if (node.clash.password) proxyLines.push(`    password: ${yamlSafeQuote(node.clash.password)}`);
      if (node.clash.uuid) proxyLines.push(`    uuid: ${yamlSafeQuote(node.clash.uuid)}`);
      if (node.clash.sni) proxyLines.push(`    sni: ${yamlSafeQuote(node.clash.sni)}`);
      if (node.clash.servername) proxyLines.push(`    servername: ${yamlSafeQuote(node.clash.servername)}`);
      if (node.clash['skip-cert-verify'] !== undefined) proxyLines.push(`    skip-cert-verify: ${node.clash['skip-cert-verify']}`);
      if (node.clash.obfs) proxyLines.push(`    obfs: ${node.clash.obfs}`);
      if (node.clash['obfs-password']) proxyLines.push(`    obfs-password: ${yamlSafeQuote(node.clash['obfs-password'])}`);
      if (node.clash.alpn) proxyLines.push(`    alpn: [${node.clash.alpn.map(yamlSafeQuote).join(', ')}]`);
      if (node.clash.network) proxyLines.push(`    network: ${node.clash.network}`);
      if (node.clash.tls !== undefined) proxyLines.push(`    tls: ${node.clash.tls}`);
      if (node.clash.flow) proxyLines.push(`    flow: ${node.clash.flow}`);
      if (node.clash['client-fingerprint']) proxyLines.push(`    client-fingerprint: ${node.clash['client-fingerprint']}`);

      if (node.clash.ip) proxyLines.push(`    ip: ${yamlSafeQuote(node.clash.ip)}`);
      if (node.clash['public-key']) proxyLines.push(`    public-key: ${yamlSafeQuote(node.clash['public-key'])}`);
      if (node.clash['private-key']) proxyLines.push(`    private-key: ${yamlSafeQuote(node.clash['private-key'])}`);
      if (node.clash.udp !== undefined) proxyLines.push(`    udp: ${node.clash.udp}`);
      if (node.clash['remote-dns-resolve'] !== undefined) proxyLines.push(`    remote-dns-resolve: ${node.clash['remote-dns-resolve']}`);
      if (node.clash.dns) proxyLines.push(`    dns: [${node.clash.dns.map(yamlSafeQuote).join(', ')}]`);
      if (node.clash.mtu) proxyLines.push(`    mtu: ${node.clash.mtu}`);
      if (node.clash['congestion-controller']) proxyLines.push(`    congestion-controller: ${yamlSafeQuote(node.clash['congestion-controller'])}`);


      if (node.clash['ws-opts']) {
        proxyLines.push(`    ws-opts:`);
        proxyLines.push(`      path: ${yamlSafeQuote(node.clash['ws-opts'].path)}`);
        if (node.clash['ws-opts'].headers) {
          proxyLines.push(`      headers:`);
          for (const [k, v] of Object.entries(node.clash['ws-opts'].headers)) {
            proxyLines.push(`        ${k}: ${yamlSafeQuote(v)}`);
          }
        }
      }

      if (node.clash['httpupgrade-opts']) {
        proxyLines.push(`    httpupgrade-opts:`);
        proxyLines.push(`      path: ${yamlSafeQuote(node.clash['httpupgrade-opts'].path)}`);
        proxyLines.push(`      host: ${yamlSafeQuote(node.clash['httpupgrade-opts'].host)}`);
      }

      if (node.clash['grpc-opts']) {
        proxyLines.push(`    grpc-opts:`);
        proxyLines.push(`      grpc-service-name: ${yamlSafeQuote(node.clash['grpc-opts']['grpc-service-name'])}`);
      }

      if (node.clash.cipher) proxyLines.push(`    cipher: ${node.clash.cipher}`);
      if (node.clash.version) proxyLines.push(`    version: ${node.clash.version}`);
    }

    const proxiesBlock = proxyLines.join('\n');
    const proxyListStr = proxyNames.map(name => `      - ${yamlSafeQuote(name)}`).join('\n');

    return `# HEX - Clash Meta (Mihomo) Subscription
port: 7890
socks-port: 7891
allow-lan: true
mode: rule
log-level: info

proxies:
${proxiesBlock}

proxy-groups:
  - name: "🛡️ HEX"
    type: select
    proxies:
      - "⚡ Auto Select"
${proxyListStr}

  - name: "⚡ Auto Select"
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    proxies:
${proxyListStr}

rules:
  - MATCH,"🛡️ HEX"
`;
  }

  buildSingBoxClientJson(nodes) {
    const outbounds = [];
    const proxyTags = [];

    for (const node of nodes) {
      if (node.singboxOutbound && Array.isArray(node.singboxOutbound)) {
        for (const ob of node.singboxOutbound) {
          outbounds.push(ob);
        }
        proxyTags.push(node.singboxOutbound[0].tag);
      }
    }

    const allOutbounds = [];

    if (proxyTags.length > 0) {
      allOutbounds.push(
        {
          type: 'selector',
          tag: '🛡️ HEX',
          outbounds: ['⚡ Auto Select', ...proxyTags]
        },
        {
          type: 'urltest',
          tag: '⚡ Auto Select',
          outbounds: [...proxyTags],
          url: 'http://www.gstatic.com/generate_204',
          interval: '5m'
        }
      );
    }

    allOutbounds.push(...outbounds);
    allOutbounds.push(
      { type: 'direct', tag: 'direct' },
      { type: 'block', tag: 'block' }
    );

    return JSON.stringify({
      log: { level: 'info' },
      outbounds: allOutbounds
    }, null, 2);
  }
}

// --- Module: lib/panel/http-panel.js ---
function createHttpPanel(config, stateManager, engineStatusGetter, resolvedHostGetter) {
  const app = express();
  const panelPath = config.panelPath.replace(/^\//, '') || 'hex';

  // Token authentication middleware
  const authMiddleware = (req, res, next) => {
    if (!config.panelToken) return next();

    const authHeader = req.headers.authorization;
    const bearer = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    const queryToken = req.query.token;

    if (queryToken === config.panelToken || bearer === config.panelToken) {
      return next();
    }

    res.status(401).send('Unauthorized: Invalid or missing panelToken.');
  };

  // Asset routes
  app.get('/hex-assets/app.css', (req, res) => {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    res.send(AssetManager.getAppCss());
  });

  app.get('/hex-assets/app.js', (req, res) => {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.send(AssetManager.getAppJs());
  });


  // Brand logo
  app.get('/hex-assets/logo.png', (req, res) => {
    const imgBuffer = AssetManager.getLogoPng();
    if (imgBuffer) {
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(imgBuffer);
    } else {
      res.status(404).send('Logo not found');
    }
  });

  // Embedded responsive panel background (16:9 source; CSS adapts it to 9:16 mobile view)
  app.get('/hex-assets/panel-bg.jpg', (req, res) => {
    const imgBuffer = AssetManager.getPanelBgJpg();
    if (imgBuffer) {
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(imgBuffer);
    } else {
      res.status(404).send('Panel background not found');
    }
  });

  // Crisp cyberpunk panel background (vector, no compression artifacts)
  app.get('/hex-assets/cyber-bg.svg', (req, res) => {
    const svgBuffer = AssetManager.getCyberBgSvg();
    if (svgBuffer) {
      res.setHeader('Content-Type', 'image/svg+xml');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(svgBuffer);
    } else {
      res.status(404).send('Background not found');
    }
  });

  // Exact ninja background crop from the supplied HEX UI banner
  app.get('/hex-assets/ninja-bg.png', (req, res) => {
    const imgBuffer = AssetManager.getNinjaBgPng();
    if (imgBuffer) {
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(imgBuffer);
    } else {
      res.status(404).send('Ninja background not found');
    }
  });

  // Background images bg1.jpg ... bg5.jpg
  app.get('/hex-assets/bg:id.jpg', (req, res) => {
    const id = req.params.id;
    const imgBuffer = AssetManager.getBackgroundImage(id);
    if (imgBuffer) {
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(imgBuffer);
    } else {
      res.status(404).send('Image not found');
    }
  });

  // Helper to get active host for request
  const getRequestHost = (req) => {
    if (config.forceHost) return config.forceHost;
    if (resolvedHostGetter) {
      const h = resolvedHostGetter();
      if (h && h !== '127.0.0.1') return h;
    }
    if (config.domain) return config.domain;
    if (req && req.headers && req.headers.host) {
      return req.headers.host.split(':')[0];
    }
    return '127.0.0.1';
  };

  // Health endpoint
  app.get('/health', (req, res) => {
    const engines = engineStatusGetter ? engineStatusGetter() : {};
    const host = getRequestHost(req);
    const linkGen = new LinkGenerator(config, stateManager.state, host);
    const allNodes = linkGen.getAllNodes({ compat: 'full', allowLocalHostLinks: true });

    res.json({
      ok: true,
      brand: config.brand,
      product: config.product,
      uptime: process.uptime(),
      publicPort: config.publicPort,
      host,
      forceHost: config.forceHost || '',
      engines,
      nodes: allNodes.map(node => ({
        name: node.name,
        type: node.type,
        compat: node.compat,
        uri: node.uri,
        wgConf: node.wgConf || null,
        singboxJson: node.singboxJson || null,
        note: node.note || null
      }))
    });
  });

  // Lightweight recent logs endpoint for the panel.
  app.get('/logs', authMiddleware, (req, res) => {
    const files = [
      ['sing-box', stateManager.paths.singboxLog],
      ['xray', stateManager.paths.xrayLog],
      ['cloudflared', stateManager.paths.cloudflaredLog]
    ];
    const chunks = [];
    const tail = (file, maxLines = 180) => {
      try {
        if (!fs.existsSync(file)) return '';
        const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
        return lines.slice(-maxLines).join('\n').trim();
      } catch { return ''; }
    };
    for (const [name, file] of files) {
      const text = tail(file);
      if (text) chunks.push(`===== ${name} =====\n${text}`);
    }
    res.json({ ok: true, text: chunks.join('\n\n') || 'No engine logs available yet.' });
  });

  // Panel HTML endpoints
  const renderPanel = (req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(AssetManager.getIndexHtml());
  };

  app.get('/', authMiddleware, renderPanel);
  app.get(`/${panelPath}`, authMiddleware, renderPanel);

  // Subscriptions: Base64 & Raw
  app.get([`/${panelPath}/base64`, `/${panelPath}/raw`], authMiddleware, (req, res) => {
    const isBase64 = req.path.endsWith('/base64');
    const compatMode = req.query.compat || 'v2ray'; // Default to strict v2ray compatibility
    const host = getRequestHost(req);

    const linkGen = new LinkGenerator(config, stateManager.state, host);
    const nodes = linkGen.getAllNodes({
      compat: compatMode,
      allowLocalHostLinks: config.allowLocalHostLinks
    });

    const links = nodes.map(n => n.uri);
    const text = links.join('\n');

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="HEX.txt"');
    res.setHeader('Profile-Update-Interval', '24');
    res.setHeader('Subscription-Userinfo', 'upload=0; download=0; total=0; expire=0');

    if (isBase64) {
      res.send(Buffer.from(text).toString('base64'));
    } else {
      res.send(text);
    }
  });

  // Hiddify-compatible subscription: strict client-safe URI set.
  app.get([`/${panelPath}/hiddify`, `/${panelPath}/hiddify/base64`], authMiddleware, (req, res) => {
    const host = getRequestHost(req);
    const linkGen = new LinkGenerator(config, stateManager.state, host);
    const nodes = linkGen.getAllNodes({ compat: 'v2ray', allowLocalHostLinks: config.allowLocalHostLinks });
    const text = nodes.map(n => n.uri).join('\n');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', 'inline; filename="HEX-Hiddify.txt"');
    res.setHeader('Profile-Title', 'HEX');
    res.setHeader('Profile-Update-Interval', '24');
    res.send(Buffer.from(text).toString('base64'));
  });

  // Subscriptions: Clash Meta (Mihomo)
  app.get([`/${panelPath}/clash`, `/${panelPath}/clash.yaml`], authMiddleware, (req, res) => {
    const host = getRequestHost(req);
    const linkGen = new LinkGenerator(config, stateManager.state, host);
    const nodes = linkGen.getAllNodes({ compat: 'full', allowLocalHostLinks: true });
    const yaml = linkGen.buildClashMetaYaml(nodes);

    res.setHeader('Content-Type', 'text/yaml; charset=utf-8');
    res.setHeader('Content-Disposition', 'inline; filename="HEX.yaml"');
    res.setHeader('Profile-Update-Interval', '24');
    res.send(yaml);
  });

  // Subscriptions: Sing-box client JSON
  app.get([`/${panelPath}/sb/raw`, `/${panelPath}/sb/base64`], authMiddleware, (req, res) => {
    const isBase64 = req.path.endsWith('/base64');
    const host = getRequestHost(req);
    const linkGen = new LinkGenerator(config, stateManager.state, host);
    const nodes = linkGen.getAllNodes({ compat: 'full', allowLocalHostLinks: true });
    const jsonStr = linkGen.buildSingBoxClientJson(nodes);

    res.setHeader('Content-Type', isBase64 ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8');
    if (isBase64) {
      res.send(Buffer.from(jsonStr).toString('base64'));
    } else {
      res.send(jsonStr);
    }
  });

  // Subscriptions: Xray client JSON
  app.get([`/${panelPath}/xray/raw`, `/${panelPath}/xray/base64`], authMiddleware, (req, res) => {
    const isBase64 = req.path.endsWith('/base64');
    const jsonStr = stateManager.state.xrayJson || '{}';

    res.setHeader('Content-Type', isBase64 ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8');
    if (isBase64) {
      res.send(Buffer.from(jsonStr).toString('base64'));
    } else {
      res.send(jsonStr);
    }
  });

  const server = http.createServer(app);
  return { app, server };
}

// --- Module: lib/mux/tcp-router.js ---
class TcpRouter {
  constructor(config, targetPorts, expressServer) {
    this.config = config;
    this.ports = targetPorts;
    this.httpServer = expressServer;
    this.server = null;
  }

  pipeToBackend(clientSocket, firstChunk, targetPort, label) {
    const backend = net.connect(targetPort, '127.0.0.1', () => {
      backend.write(firstChunk);
      clientSocket.pipe(backend);
      backend.pipe(clientSocket);
      clientSocket.resume();
    });

    backend.on('error', (err) => {
      const now = Date.now();
      if (!this._lastWarns) this._lastWarns = {};
      if (!this._lastWarns[label] || now - this._lastWarns[label] > 15000) {
        Logger.warn(`NT • ROUTER: ${label} backend :${targetPort} unreachable (${err.message})`);
        this._lastWarns[label] = now;
      }
      try { clientSocket.destroy(); } catch {}
    });

    clientSocket.on('error', () => {
      try { backend.destroy(); } catch {}
    });
  }

  attachUpgradeHandlers() {
    this.httpServer.on('upgrade', (req, socket, head) => {
      const url = req.url || '';
      const wsPath = `/${this.config.panelPath}-ws`;
      const huPath = `/${this.config.panelPath}-hu`;
      const xhPath = `/${this.config.panelPath}-xh`;
      const trPath = `/${this.config.panelPath}-trojan`;

      let destPort = null;
      let label = 'Unknown Upgrade';

      if (url.startsWith(wsPath) && this.ports.vlessWs) {
        destPort = this.ports.vlessWs;
        label = 'VLESS-WS';
      } else if (url.startsWith(huPath) && this.ports.vlessHu) {
        destPort = this.ports.vlessHu;
        label = 'VLESS-HTTPUpgrade';
      } else if (url.startsWith(xhPath) && this.ports.xray) {
        destPort = this.ports.xray;
        label = 'VLESS-XHTTP';
      } else if (url.startsWith(trPath) && this.ports.trojanWs) {
        destPort = this.ports.trojanWs;
        label = 'Trojan-WS';
      }

      if (!destPort) {
        socket.write('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
        socket.destroy();
        return;
      }

      const backend = net.connect(destPort, '127.0.0.1', () => {
        let headersStr = `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n`;
        for (let i = 0; i < req.rawHeaders.length; i += 2) {
          headersStr += `${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}\r\n`;
        }
        headersStr += '\r\n';

        backend.write(headersStr);
        if (head && head.length > 0) {
          backend.write(head);
        }

        socket.pipe(backend);
        backend.pipe(socket);
      });

      backend.on('error', () => {
        try { socket.destroy(); } catch {}
      });

      socket.on('error', () => {
        try { backend.destroy(); } catch {}
      });
    });
  }

  start() {
    this.attachUpgradeHandlers();

    this.server = net.createServer((socket) => {
      socket.once('data', (chunk) => {
        socket.pause();

        // 1. SOCKS5 check (byte 0x05)
        if (this.config.enable.socks && this.ports.socks && chunk.length >= 2 && chunk[0] === 0x05) {
          this.pipeToBackend(socket, chunk, this.ports.socks, 'SOCKS5');
          return;
        }

        // 2. TLS ClientHello check (0x16 0x03)
        if (chunk.length >= 3 && chunk[0] === 0x16 && chunk[1] === 0x03) {
          const sni = parseClientHelloSni(chunk);
          let target = null;

          if (this.config.enable.shadowTlsVless && this.ports.shadowTls && sni === this.config.shadowTls.sni) {
            target = { port: this.ports.shadowTls, label: 'ShadowTLS-VLESS' };
          } else if (this.config.enable.shadowTlsVless && this.ports.shadowTls) {
            target = { port: this.ports.shadowTls, label: 'ShadowTLS-Fallback' };
          }

          if (target) {
            this.pipeToBackend(socket, chunk, target.port, target.label);
            return;
          }
        }

        // 3. HTTP Proxy check (CONNECT or absolute URL)
        if (this.config.enable.httpProxy && this.ports.httpProxy) {
          const headerSnippet = chunk.toString('latin1', 0, Math.min(chunk.length, 256));
          if (/^CONNECT /i.test(headerSnippet) || /^(GET|POST|HEAD) https?:\/\//i.test(headerSnippet)) {
            this.pipeToBackend(socket, chunk, this.ports.httpProxy, 'HTTP-Proxy');
            return;
          }
        }

        // 4. gRPC check (HTTP/2 cleartext connection preface)
        if (this.config.enable.vlessGrpc && this.ports.vlessGrpc && chunk.length >= 16) {
          if (chunk.toString('latin1', 0, 16) === 'PRI * HTTP/2.0\r\n') {
            this.pipeToBackend(socket, chunk, this.ports.vlessGrpc, 'VLESS-gRPC');
            return;
          }
        }

        // 5. Shadowsocks check: raw encrypted stream doesn't look like standard HTTP verbs
        const firstWords = chunk.toString('latin1', 0, Math.min(chunk.length, 8));
        const isHttpVerb = /^(GET|POST|PUT|HEAD|OPTIONS|DELETE|PATCH|TRACE) /i.test(firstWords);

        if (!isHttpVerb && this.config.enable.shadowsocks && this.ports.shadowsocks) {
          this.pipeToBackend(socket, chunk, this.ports.shadowsocks, 'Shadowsocks');
          return;
        }

        // 5. Fallback: Hand off to internal HTTP server (Express panel & WS upgrades)
        socket.unshift(chunk);
        this.httpServer.emit('connection', socket);
        socket.resume();
      });

      socket.on('error', () => {});
    });

    return new Promise((resolve, reject) => {
      this.server.listen(this.config.publicPort, '0.0.0.0', () => {
        Logger.success(`Public TCP multiplexer listening on 0.0.0.0:${this.config.publicPort}`);
        resolve(this.server);
      });
      this.server.on('error', reject);
    });
  }

  stop() {
    if (this.server) {
      try { this.server.close(); } catch {}
    }
  }
}

// --- Module: lib/boot.js ---
async function resolvePublicHost(config) {
  if (config.forceHost) return config.forceHost;
  if (config.domain) return config.domain;
  if (process.env.CFIP) return process.env.CFIP;
  if (process.env.DOMAIN || process.env.SB_DOMAIN) return process.env.DOMAIN || process.env.SB_DOMAIN;

  try {
    const res = await axios.get('https://api.ipify.org?format=text', { timeout: 3500 });
    if (res.data && typeof res.data === 'string' && res.data.trim()) {
      return res.data.trim();
    }
  } catch {}

  try {
    const res = await axios.get('https://ifconfig.me/ip', { timeout: 3500 });
    if (res.data && typeof res.data === 'string' && res.data.trim()) {
      return res.data.trim();
    }
  } catch {}

  try {
    const res = await axios.get('https://1.1.1.1/cdn-cgi/trace', { timeout: 3500 });
    if (res.data && typeof res.data === 'string') {
      const match = res.data.match(/ip=([^\r\n]+)/);
      if (match && match[1]) return match[1].trim();
    }
  } catch {}

  return '127.0.0.1';
}

async function startGate(userConfig = {}) {
  // 1. Banner & notices
  Logger.banner();

  // 2. Build configuration
  const config = buildConfig(userConfig);
  Logger.section('Configuration');
  Logger.item('Public Port', config.publicPort);
  Logger.item('Panel Path', `/${config.panelPath}`);
  Logger.item('Data Directory', config.paths.dataDir);

  // 3. Persistent state
  const stateMgr = new StateManager(config.paths, config);
  const state = stateMgr.loadOrCreate();
  Logger.item('UUID', state.uuid);

  // 4. Resolve host / IP
  const resolvedHost = await resolvePublicHost(config);
  stateMgr.setPublicIp(resolvedHost);
  Logger.item('Resolved Host', resolvedHost);

  // 5. Allocate dynamic internal ports
  const allocatedPorts = {};
  if (config.enable.vlessWs) allocatedPorts.vlessWs = await allocatePorts();
  if (config.enable.vlessHttpUpgrade) allocatedPorts.vlessHu = await allocatePorts();
  if (config.enable.vlessGrpc) allocatedPorts.vlessGrpc = await allocatePorts();
  if (config.enable.trojanWs) allocatedPorts.trojanWs = await allocatePorts();
  if (config.enable.shadowTlsVless) allocatedPorts.shadowTls = await allocatePorts();
  if (config.enable.shadowsocks) allocatedPorts.shadowsocks = await allocatePorts();
  if (config.enable.socks) allocatedPorts.socks = await allocatePorts();
  if (config.enable.httpProxy) allocatedPorts.httpProxy = await allocatePorts();
  if (config.enable.vlessXhttp) allocatedPorts.xray = await allocatePorts();

  // 6. Manage Binaries
  Logger.section('Engines & Binaries');
  const binManager = new BinaryManager(config);

  const hasSingBox = await binManager.ensureSingBox();
  let hasXray = false;
  if (config.enable.vlessXhttp) {
    hasXray = await binManager.ensureXray();
  }
  let hasCloudflared = false;
  if (config.enable.argo) {
    hasCloudflared = await binManager.ensureCloudflared();
  }

  // 7. Start Engine Instances
  let singboxInstance = null;
  if (hasSingBox) {
    singboxInstance = new SingBoxEngine(config, stateMgr, allocatedPorts);
    singboxInstance.start();
  } else {
    Logger.warn('sing-box binary could not be started. (Mock/offline mode active).');
  }

  let xrayInstance = null;
  if (hasXray && allocatedPorts.xray) {
    xrayInstance = new XrayEngine(config, stateMgr, allocatedPorts.xray);
    xrayInstance.start();
  }

  let argoInstance = null;
  let argoDomain = null;
  if (hasCloudflared && config.enable.argo) {
    argoInstance = new ArgoTunnel(config, config.publicPort);
    argoDomain = await argoInstance.start();
  }

  // 8. Generate share links & subscriptions
  const linkGen = new LinkGenerator(config, stateMgr.state, resolvedHost);
  const compatNodes = linkGen.getAllNodes({ compat: 'v2ray', argoDomain, allowLocalHostLinks: config.allowLocalHostLinks });
  const allNodes = linkGen.getAllNodes({ compat: 'full', argoDomain, allowLocalHostLinks: true });
  const links = compatNodes.map(n => n.uri);
  const clashYaml = linkGen.buildClashMetaYaml(allNodes);
  const singboxJson = linkGen.buildSingBoxClientJson(allNodes);

  stateMgr.setLinks(links, clashYaml, singboxJson);

  // 9. HTTP Panel & TCP multiplexer
  const engineStatusGetter = () => ({
    singbox: !!(singboxInstance && singboxInstance.process && !singboxInstance.process.killed),
    xray: !!(xrayInstance && xrayInstance.process && !xrayInstance.process.killed),
    argo: !!(argoInstance && argoInstance.process && !argoInstance.process.killed)
  });

  const { server: expressServer } = createHttpPanel(config, stateMgr, engineStatusGetter, () => resolvedHost);
  const tcpRouter = new TcpRouter(config, allocatedPorts, expressServer);
  await tcpRouter.start();

  // 10. Summary
  const panelUrl = `http://${resolvedHost}:${config.publicPort}/${config.panelPath}`;
  Logger.section('NT • NETWORK COMMAND CENTER');
  Logger.item('🌐  CONTROL PANEL', panelUrl);
  Logger.item('⚡  CORE SUB', `${panelUrl}/base64`);
  Logger.item('🧬  FULL SUB', `${panelUrl}/base64?compat=full`);
  Logger.item('🎛  CLASH YAML', `${panelUrl}/clash`);
  Logger.item('🧩  SING-BOX JSON', `${panelUrl}/sb/raw`);
  Logger.item('📡  ACTIVE NODES', compatNodes.length);

  Logger.section('NT • NODE MATRIX');
  compatNodes.forEach((n, i) => {
    Logger.item(`${String(i + 1).padStart(2, '0')} • ${n.type}`, n.uri);
  });

  // Graceful shutdown
  const shutdown = () => {
    Logger.info('Stopping HEX...');
    if (singboxInstance) singboxInstance.stop();
    if (xrayInstance) xrayInstance.stop();
    if (argoInstance) argoInstance.stop();
    if (tcpRouter) tcpRouter.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  return {
    config,
    state: stateMgr.state,
    nodes: compatNodes,
    allNodes,
    panelUrl,
    allocatedPorts,
    tcpRouter,
    singboxInstance,
    xrayInstance,
    argoInstance,
    shutdown
  };
}

// --- Auto-start execution ---
if (require.main === module) {
  startGate(BK_CONFIG).catch(err => {
    console.error('[FATAL] Failed to start HEX:', err);
    process.exit(1);
  });
}

module.exports = {
  BK_CONFIG,
  startGate
};
