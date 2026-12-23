/**
 * core-bridge.js
 * Inclua este script dentro de core/run.html (freej2me-web) ou core/index.html (j2me-web)
 * para receber os eventos de botão enviados pelo joystick via postMessage.
 */
(function () {
  "use strict";

  function fireKey(action, data) {
    var type = action === "down" ? "keydown" : "keyup";
    var ev = new KeyboardEvent(type, {
      key: data.key || "",
      code: data.code || "",
      keyCode: data.keyCode || 0,
      which: data.keyCode || 0,
      bubbles: true,
      cancelable: true
    });
    var target = document.activeElement || document.body || document;
    target.dispatchEvent(ev);
    document.dispatchEvent(ev);
  }

  window.addEventListener("message", function (event) {
    var msg = event && event.data;
    if (!msg || msg.type !== "j2me-key") return;
    fireKey(msg.action, msg);
  });
})();
