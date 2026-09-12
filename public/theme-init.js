(function () {
  try {
    var root = document.documentElement;
    var raw = localStorage.getItem("gym-management-data");
    if (!raw) return;
    var data = JSON.parse(raw);
    var theme = data && data.settings && data.settings.theme;
    var language = data && data.settings && data.settings.language;
    if (theme === "dark") root.classList.add("dark");
    if (language === "en") {
      root.setAttribute("dir", "ltr");
      root.setAttribute("lang", "en");
    } else {
      root.setAttribute("dir", "rtl");
      root.setAttribute("lang", "fa");
    }
  } catch (e) {}
})();
