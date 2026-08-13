(function () {
  try {
    var raw = localStorage.getItem("gym-management-data");
    if (!raw) return;
    var data = JSON.parse(raw);
    var theme = data && data.settings && data.settings.theme;
    var language = data && data.settings && data.settings.language;
    if (theme === "dark") document.documentElement.classList.add("dark");
    if (language === "fa") {
      document.documentElement.setAttribute("dir", "rtl");
      document.documentElement.setAttribute("lang", "fa");
    }
  } catch (e) {}
})();
