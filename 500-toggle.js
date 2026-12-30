/**
 * Client-side 500 Error Mode interceptor.
 * Mirrors NEXT_PUBLIC_500_MODE so the 500 screen shows on
 * static hosting (and local file opens) where Edge middleware may not run.
 *
 * Set to "true" to show the 500 Error screen.
 * Set to "false" to serve the application normally.
 */
(function () {
  var NEXT_PUBLIC_500_MODE = "true";

  if (NEXT_PUBLIC_500_MODE !== "true") {
    return;
  }

  var path = (window.location.pathname || "").replace(/\\/g, "/");
  if (path.indexOf("500.html") !== -1) {
    return;
  }

  window.location.replace(new URL("500.html", window.location.href).href);
})();
