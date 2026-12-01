function lesson(id, title, intro, sections) {
  return { id, title, intro, sections };
}

function section(title, html, trace = "", check = null, anchor = "") {
  return { title, html, traces: [trace].flat().filter(Boolean), check, anchor };
}

function quiz(prompt, options, correct, why) {
  return { prompt, options, correct, why };
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

