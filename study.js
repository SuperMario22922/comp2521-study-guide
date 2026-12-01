const main = document.querySelector("#main");
const documentPage = document.body.dataset.studyPage;
const pageFiles = {
  start: "index.html",
  theory: "theory.html",
  programming: "programming.html",
  reference: "reference.html",
  practice: "practice.html",
  sources: "sources.html",
};
const sessionValues = new Map();

const userAgent = navigator.userAgent;
const isPhone = /\b(?:iPhone|iPod|Windows Phone)\b/.test(userAgent) ||
  (/\bAndroid\b/.test(userAgent) && /\bMobile\b/.test(userAgent));
const layoutBreakpoints = [
  ["compact-header", 840],
  ["stacked-layout", 680],
  ["reference-cards", 550],
  ["compact-navigation", 460],
];

for (const [className, maxWidth] of layoutBreakpoints) {
  const query = matchMedia(`(max-width: ${maxWidth}px)`);
  const update = () => document.documentElement.classList.toggle(className, isPhone || query.matches);
  update();
  query.addEventListener("change", update);
}

if (window.Prism) {
  Prism.languages.insertBefore("c", "punctuation", {
    "block-opening": { pattern: /\)[ \t]+\{/, alias: "punctuation" },
  });
  Prism.languages.c.identifier = /\b[A-Za-z_]\w*\b/;
  Prism.hooks.add("wrap", token => {
    const controlFlow = /^(?:break|case|continue|default|do|else|for|goto|if|return|switch|while)$/;
    if (token.language === "c" && token.type === "keyword" && controlFlow.test(token.content)) {
      token.classes.push("control-flow");
    }
  });
}

function read(key, fallback) {
  try {
    const value = localStorage.getItem("comp2521-comprehensive:" + key);
    return value === null ? (sessionValues.get(key) ?? fallback) : JSON.parse(value);
  } catch {
    return sessionValues.get(key) ?? fallback;
  }
}

function write(key, value) {
  sessionValues.set(key, value);
  try {
    localStorage.setItem("comp2521-comprehensive:" + key, JSON.stringify(value));
  } catch {}
}

function slug(label) {
  return label.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function sectionId(block) {
  return block.anchor || slug(block.title);
}

function inlineCodeMarkup(text) {
  return text.split(/`([^`\n]+)`/g).map((part, index) => {
    const escaped = escapeHtml(part);
    return index % 2 === 0 ? escaped : `<code>${escaped}</code>`;
  }).join("");
}

function link(href, title, extra = "") {
  return `<a class="button ${extra}" href="#${href}">${escapeHtml(title)}</a>`;
}

function renderStart() {
  main.innerHTML = `
    <div class="home-grid">
      <div class="home-intro">
        <p class="eyebrow">Data Structures and Algorithms</p>
        <h1>Comprehensive Study Guide</h1>
        <p class="lede">See one example work from start to finish. Then try a small question yourself. Start with the basics, even if you’ve seen them before.</p>
        <div class="actions">
          ${link("t-sorts", "Learn the sorts", "primary-button")}
          ${link("p-pointers", "Learn C lists")}
          ${link("reference", "Find a rule quickly")}
        </div>
      </div>
      <div data-trace="list-build"></div>
    </div>
    <div class="home-bottom">
      <section class="route-strip" aria-labelledby="pick-topic">
        <h2 id="pick-topic">Pick what you need today</h2>
        <ul class="route-links">
          <li><a href="#t-basics">Recursion and Big O <small>Count the work</small></a></li>
          <li><a href="#p-start">Working with starter files <small>Where to write and test</small></a></li>
          <li><a href="#p-trees">Recursive tree functions <small>Return counts from children</small></a></li>
          <li><a href="#t-mst">Prim and Kruskal <small>See them on the same graph</small></a></li>
          <li><a href="#practice">Practice questions <small>Reveal answers when ready</small></a></li>
        </ul>
      </section>
      <section class="score-note" aria-labelledby="exam-marks">
        <h2 id="exam-marks">Final exam marks</h2>
        <div class="score-row">
          <div><strong>12.5 / 50</strong><span>Minimum theory</span></div>
          <div><strong>12.5 / 50</strong><span>Minimum programming</span></div>
          <div><strong>40 / 100</strong><span>Minimum overall</span></div>
        </div>
        <p>If you score 22 in theory, aim for at least 18 in programming to reach 40 overall. The older papers split marks differently.</p>
        <a href="https://webcms3.cse.unsw.edu.au/COMP2521/26T3/resources/125703" target="_blank" rel="noopener">Official exam information</a>
      </section>
    </div>`;
}

function renderLesson(group, lesson, entries) {
  const groupName = group === "theory" ? "Theory" : "Programming";
  const isSnippetsPage = lesson.id === "p-snippets";
  const wrapLines = isSnippetsPage && read("wrap-snippet-lines", true);
  const index = entries.indexOf(lesson);
  const after = entries[index + 1];
  const before = entries[index - 1];
  const toc = entries.map(entry => `<a href="#${entry.id}"${entry === lesson ? ' aria-current="location"' : ""}>${escapeHtml(entry.title)}</a>`).join("");
  const options = entries.map(entry => `<option value="${entry.id}"${entry === lesson ? " selected" : ""}>${escapeHtml(entry.title)}</option>`).join("");
  const outline = lesson.sections.map(block => `<li><a href="#${lesson.id}/${sectionId(block)}">${escapeHtml(block.title)}</a></li>`).join("");
  const sections = lesson.sections.map(block => {
    const id = sectionId(block);
    const href = lesson.id + "/" + id;
    const sort = group === "theory" && SORTING_REFERENCE.find(entry => entry[4] === href);
    const examples = block.examples || [];
    const drills = (group === "programming" ? CODING_DRILLS : []).filter(drill => drill.lesson === href)
      .map(drill => ({ drill, example: examples.find(example => drill.examples.includes(example)) }));
    return `<section id="${id}" class="lesson-block">
      <h2>${escapeHtml(block.title)}</h2>
      ${sort ? `<div class="lesson-sort-summary">
        <p><strong>Time</strong> ${inlineCodeMarkup(sort[3])}</p>
        ${sortPropertiesMarkup(sort[5])}
      </div>` : ""}
      ${block.html}
      ${examples.map(id => renderCodeExample(id, drills.filter(entry => entry.example === id).map(entry => entry.drill))).join("")}
      ${drills.filter(entry => entry.example === undefined).map(({ drill }) => renderPracticeDrill(drill, drill.title)).join("")}
      ${block.traces.map(traceId => `<div data-trace="${traceId}"></div>`).join("")}
      ${block.check ? quizMarkup(block.check, lesson.id + "-" + id) : ""}
    </section>`;
  }).join("");
  main.innerHTML = `<div class="course-layout">
      <nav class="sidebar" aria-label="${groupName} lessons"><p><strong>${groupName} lessons</strong></p>${toc}</nav>
      <article class="lesson${isSnippetsPage ? " snippets-page" : ""}${wrapLines ? " wrap-snippet-lines" : ""}">
        <label class="mobile-topics">${groupName} lesson <select id="topic-select">${options}</select></label>
        <p class="eyebrow">${groupName}</p>
        <h1>${escapeHtml(lesson.title)}</h1>
        ${isSnippetsPage ? `<label class="snippet-wrap-option">
          <input type="checkbox" id="snippet-wrap"${wrapLines ? " checked" : ""}> Wrap lines
        </label>` : ""}
        ${lesson.intro ? `<p class="lede">${escapeHtml(lesson.intro)}</p>` : ""}
        ${outline ? `<nav aria-label="In this lesson"><ul class="lesson-outline">${outline}</ul></nav>` : ""}
        ${sections}
        <nav class="lesson-footer" aria-label="Next and previous lessons">
          ${before ? link(before.id, "← " + before.title) : link("start", "← Start here")}
          ${after ? link(after.id, after.title + " →", "next primary-button") : link("practice/" + group, "Try the practice questions →", "next primary-button")}
        </nav>
      </article>
    </div>`;
  const wrapOption = main.querySelector("#snippet-wrap");
  wrapOption?.addEventListener("change", () => {
    wrapOption.closest(".lesson").classList.toggle("wrap-snippet-lines", wrapOption.checked);
    write("wrap-snippet-lines", wrapOption.checked);
  });

  const picker = main.querySelector("#topic-select");
  picker.addEventListener("change", () => {
    rememberScroll();
    location.hash = picker.value;
  });
}

function renderCodeExample(id, drills) {
  const example = C_EXAMPLES[id];
  return `<div class="code-example" id="example-${id}">
    <h3>${escapeHtml(example.title)}</h3>
    <p>${inlineCodeMarkup(example.task)}</p>
    <p class="code-check"><strong>Test yourself</strong> ${inlineCodeMarkup(example.check)}</p>
    ${drills.map(drill => renderPracticeDrill(drill, drills.length > 1 ? drill.title : "")).join("")}
    <details class="code-details">
      <summary>Show worked C</summary>
      <p class="code-starter">${inlineCodeMarkup(example.starter)}</p>
      <div class="code-tools">
        <button class="button" type="button" data-copy-code="${id}">Copy C code</button>
        <span role="status"></span>
      </div>
      <pre tabindex="0" aria-label="${escapeHtml(example.title)} C code"><code class="language-c">${escapeHtml(example.code)}</code></pre>
    </details>
  </div>`;
}

function renderPracticeDrill(drill, title) {
  const folder = "practice/" + drill.id;
  return `<details class="drill-details" id="drill-${drill.id}">
    <summary>Try it yourself<span${title ? "" : ' class="drill-name"'}> · ${escapeHtml(drill.title)}</span></summary>
    <div class="drill-body">
      <p>${escapeHtml(drill.prompt)}</p>
      <div class="drill-links">
        <a href="${folder}/" class="button">Open exercise folder</a>
        <a href="${folder}/exercise.c">Starter C</a>
        <a href="${folder}/exercise.h">Header</a>
        ${drill.support ? `<a href="practice/support/${drill.support}/">Supplied files</a>` : ""}
        <a href="#p-drills">All exercises</a>
      </div>
      <p>Edit <code>exercise.c</code> in your editor, then run this in Terminal.</p>
      <div class="code-tools">
        <button type="button" class="button" data-copy-command="${drill.id}">Copy terminal command</button>
        <span role="status"></span>
      </div>
      <pre class="drill-command" tabindex="0" aria-label="Terminal command"><code class="language-bash">${escapeHtml(drillTerminalCommand(drill.id))}</code></pre>
      <div class="drill-test">
        <div><strong>Sample input</strong><p>${escapeHtml(drill.firstCase.input)}</p></div>
        <div><strong>Expected result</strong><p>${escapeHtml(drill.firstCase.expected)}</p></div>
      </div>
    </div>
  </details>`;
}

main.addEventListener("click", async event => {
  const button = event.target.closest("[data-copy-code], [data-copy-command]");
  if (!button) return;

  const status = button.nextElementSibling;
  const text = button.dataset.copyCommand
    ? drillTerminalCommand(button.dataset.copyCommand)
    : C_EXAMPLES[button.dataset.copyCode].code + "\n";
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "Copied";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(button.closest("details").querySelector("pre code"));
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Text selected. Press ⌘C or Ctrl+C.";
  }
});

function quizMarkup(question, id) {
  const state = read("quiz:" + id, null);
  const options = question.options.map((option, index) =>
    `<label><input type="radio" name="${id}" value="${index}"${index === state ? " checked" : ""}> <span>${inlineCodeMarkup(option)}</span></label>`).join("");
  const initial = state === null ? "" : feedbackFor(question, state);
  const tone = state === null ? "" : state === question.correct ? "good" : "retry";
  return `<form class="quiz" data-quiz="${id}">
    <fieldset><legend>${inlineCodeMarkup(question.prompt)}</legend>${options}</fieldset>
    <button type="submit" class="button">Check answer</button>
    <p class="feedback ${tone}" role="status">${inlineCodeMarkup(initial)}</p>
  </form>`;
}

function feedbackFor(question, answer) {
  return (answer === question.correct ? "Correct. " : "Try again. ") + question.why;
}

function activateQuizzes(lesson) {
  for (const form of main.querySelectorAll("[data-quiz]")) {
    const id = form.dataset.quiz;
    const section = lesson.sections.find(block => lesson.id + "-" + sectionId(block) === id);
    const result = form.querySelector(".feedback");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const selected = form.querySelector("input:checked");
      if (!selected) {
        result.className = "feedback retry";
        result.textContent = "Choose an answer first.";
        return;
      }
      const answer = Number(selected.value);
      write("quiz:" + id, answer);
      result.className = "feedback " + (answer === section.check.correct ? "good" : "retry");
      result.innerHTML = inlineCodeMarkup(feedbackFor(section.check, answer));
    });
  }
}

function subnav(page, group) {
  return `<nav class="subnav" aria-label="Section">
    <a class="button ${group === "theory" ? "primary-button" : ""}" href="#${page}/theory"${group === "theory" ? ' aria-current="page"' : ""}>Theory</a>
    <a class="button ${group === "programming" ? "primary-button" : ""}" href="#${page}/programming"${group === "programming" ? ' aria-current="page"' : ""}>Programming</a>
  </nav>`;
}

function renderReference(group) {
  const categories = REFERENCE[group].map(([heading, rows]) => ({ heading, rows, id: slug(heading) }));
  const topics = categories.map(({ heading, id }) =>
    `<li><a href="#reference/${group}/${id}">${escapeHtml(heading)}</a></li>`).join("");
  main.innerHTML = `<section class="collection">
    <h1>Quick reference</h1>
    <p class="lede">Click a topic to see a worked example. In the graph rows, V counts vertices and E counts edges.</p>
    ${subnav("reference", group)}
    <div class="search-panel">
      <label for="reference-search">Search ${group}</label>
      <input id="reference-search" type="search" autocomplete="off" placeholder="${group === "theory" ? "e.g. Kruskal, stable, BFS" : "e.g. append, NULL, depth"}">
    </div>
    <nav class="reference-topics" aria-label="Reference categories">
      <ul class="lesson-outline">${topics}</ul>
    </nav>
    <p class="feedback" id="reference-result" role="status"></p>
    ${categories.map(({ heading, rows, id }) => `<section class="reference-group" id="reference-${id}">
      <h2 tabindex="-1">${escapeHtml(heading)}</h2>
      ${heading === "Sorting" ? '<p class="sort-terms"><strong>Stable</strong> keeps ties in their original order. <strong>Adaptive</strong> uses order already in the input. <strong>In-place</strong> sorts in the original array without a temporary array.</p>' : ""}
      <div class="table-scroll"><table role="table"><thead><tr><th scope="col">Topic</th><th scope="col">What it’s for and how it works</th><th scope="col">Cost or check</th></tr></thead>
      <tbody role="rowgroup">${rows.map(([title, purpose, method, cost, href, , sortSummary]) => `<tr role="row">
        <th class="ref-title" scope="row" role="rowheader"><a href="#${href}">${escapeHtml(title)}</a></th>
        <td role="cell"><strong class="ref-purpose">${inlineCodeMarkup(purpose)}</strong>
          ${typeof method === "string" ? inlineCodeMarkup(method) : method.map(([label, text]) =>
            `<strong>${escapeHtml(label)}</strong> ${inlineCodeMarkup(text)}`).join(" ")}
        </td>
        <td class="ref-cost" role="cell">${sortSummary ? `
          <div><strong>Best:</strong> ${inlineCodeMarkup(sortSummary[0])}</div>
          <div><strong>Worst:</strong> ${inlineCodeMarkup(sortSummary[1])}</div>
          ${sortPropertiesMarkup(sortSummary[2])}` : referenceCostMarkup(cost)}
        </td>
      </tr>`).join("")}</tbody></table></div></section>`).join("")}
  </section>`;
  const field = main.querySelector("#reference-search");
  const sections = main.querySelectorAll(".reference-group");
  const categoryLinks = main.querySelectorAll(".reference-topics li");
  field.addEventListener("input", () => {
    const terms = field.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let matches = 0;
    sections.forEach((section, index) => {
      const heading = section.querySelector("h2").textContent;
      let count = 0;
      for (const row of section.querySelectorAll("tbody tr")) {
        const text = (heading + " " + row.textContent).toLowerCase();
        row.hidden = !terms.every(term => text.includes(term));
        if (!row.hidden) count++;
      }
      section.hidden = count === 0;
      categoryLinks[index].hidden = section.hidden;
      matches += count;
    });
    main.querySelector("#reference-result").textContent = terms.length
      ? matches ? matches + (matches === 1 ? " match" : " matches") : "No matching topics. Try a shorter term."
      : "";
  });
}

function referenceCostMarkup(cost) {
  if (typeof cost === "string") return inlineCodeMarkup(cost);

  return cost.map(line => {
    if (typeof line === "string") return `<div>${inlineCodeMarkup(line)}</div>`;
    const [label, value] = line;
    return `<div><strong>${inlineCodeMarkup(label)}:</strong> ${inlineCodeMarkup(value)}</div>`;
  }).join("\n");
}

function sortPropertiesMarkup([stability, adaptiveness, space]) {
  return `<ul class="sort-properties" aria-label="Sorting properties">
    <li>${escapeHtml(stability)}</li>
    <li>${escapeHtml(adaptiveness)}</li>
    <li><strong>In-place?</strong> ${inlineCodeMarkup(space)}</li>
  </ul>`;
}

function renderPractice(group) {
  main.innerHTML = `<section class="collection">
    <h1>Practice questions</h1>
    <p class="lede">Try a small question after its lesson. You can write an answer here, then reveal the worked response.</p>
    ${subnav("practice", group)}
    ${group === "programming" ? `<div class="actions">${link("p-drills", "Open the runnable C exercises", "primary-button")}</div>` : ""}
    <div class="practice-list">
    ${PRACTICE[group].map((item, index) => {
      const id = group + "-" + index;
      return `<article class="practice-item">
        <p class="tag">${escapeHtml(item.topic)}</p>
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(item.prompt)}</p>
        ${item.drawing ? `<div class="practice-diagram">${visualGraph(item.drawing)}</div>` : ""}
        ${item.hint ? detail("Show a hint", escapeHtml(item.hint)) : ""}
        <details class="reveal"><summary>Write an answer</summary><div class="reveal-content">
          <label class="sr-only" for="answer-${id}">Your answer for ${escapeHtml(item.title)}</label>
          <textarea id="answer-${id}" data-answer="${id}" rows="3">${escapeHtml(read("answer:" + id, ""))}</textarea>
        </div></details>
        ${detail("Show worked answer", escapeHtml(item.answer))}
        <a class="lesson-link" href="#${item.lessonId}">Review the lesson</a>
      </article>`;
    }).join("")}
    </div>
  </section>`;
  for (const field of main.querySelectorAll("[data-answer]")) {
    field.addEventListener("input", () => write("answer:" + field.dataset.answer, field.value));
  }
}

function detail(title, content) {
  return `<details class="reveal"><summary>${escapeHtml(title)}</summary><div class="reveal-content"><p>${content}</p></div></details>`;
}

function renderSources() {
  main.innerHTML = `<section class="sources">
    <h1>Course sources and exam papers</h1>
    <p class="lede">Use the 26T3 manual to check the implementation given for an algorithm. Use the past papers to try it on fresh input.</p>
    <h2>26T3 material</h2>
    <ul>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/dsa-manual">Allowed Data Structures and Algorithms Manual</a></li>
      <li><a href="https://webcms3.cse.unsw.edu.au/COMP2521/26T3/resources/125687">Lectures, code and visualisations</a></li>
      <li><a href="https://webcms3.cse.unsw.edu.au/COMP2521/26T3/resources/125703">Final exam information</a></li>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/tut/3/answers">Week 3 tutorial answers, including the bubble-up trace</a></li>
      <li><a href="../../Course%20Review%20%2B%20Exam%20Lectures/Week%2010%20-%20Monday%20Lecture.txt">Week 10 Monday review transcript</a></li>
    </ul>
    <h2>Sample and past papers</h2>
    <ul>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/sample-exam/">26T3 sample</a>. Q1 and Q2 are linked lists, Q3 and Q4 are graphs, and Q5 is about keys on one BST level.</li>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/past-exam/21T2">21T2</a>. Q10 compares two BSTs, Q12 merges lists, and Q13 counts unbalanced nodes.</li>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/past-exam/21T3">21T3</a>. Practise combining reachability with an in-degree or out-degree rule.</li>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/past-exam/22T1">22T1</a>. Q9 builds a list in blocks and Q10 compares subtree sizes.</li>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/past-exam/22T2">22T2</a>. The programming tasks overlap with sample Q2–Q5. Check each paper’s complexity requirements.</li>
      <li><a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/past-exam/22T3">22T3</a>. Q11 is the shortest sublist, Q12 counts deep leaves, and Q13 combines bounded reachability and degree.</li>
    </ul>
    <p>Some pages require your UNSW login. If you set up the starter folders on CSE, the papers are under <code>comp2521/past_exams</code>.</p>
    <h2>More practice in your revision folder</h2>
    <ul>
      <li><a href="../Programming/index.html">Programming practice pack</a> with executable drills and per-case tests</li>
      <li><a href="../COMP2521-problem-solving-workshop/index.html">Problem-solving workshop</a> with C exercises</li>
      <li><a href="../Theory/index.html">Original lecture-by-lecture theory guide</a> for more examples and a 50-mark mock</li>
    </ul>
  </section>`;
}

function visualRows(rows) {
  if (!rows.length) return "";
  return `<div class="state-rows">${rows.map(row => `<div class="state-row">
    <span class="state-label">${escapeHtml(row.label)}</span>
    <div class="cells">${(row.values.length ? row.values : ["empty"]).map((value, index) =>
      `<span class="cell ${row.active.includes(index) ? "active" : row.done.includes(index) ? "done" : row.dim.includes(index) || ["NULL", "empty", "Waiting", "—"].includes(value) ? "dim" : ""}">${escapeHtml(value)}</span>`).join("")}
    </div></div>`).join("")}</div>`;
}

function visualGraph(graph) {
  if (!graph.nodes.length) {
    return `<div class="graph-empty">${escapeHtml(graph.emptyLabel)}</div>`;
  }
  const lookup = new Map(graph.nodes.map(node => [node[0], node]));
  const edges = graph.edges.map(([from, to, weight]) => {
    const [, startX, startY] = lookup.get(from);
    const [, endX, endY] = lookup.get(to);
    const [dx, dy] = [endX - startX, endY - startY];
    const length = Math.hypot(dx, dy);
    const [ux, uy] = [dx / length, dy / length];
    const left = [startX + 17 * ux, startY + 17 * uy];
    const right = [endX - 18 * ux, endY - 18 * uy];
    const keys = [from + "|" + to, to + "|" + from];
    const active = keys.some(key => graph.activeEdges?.includes(key));
    const done = keys.some(key => graph.doneEdges?.includes(key));
    const edgeClass = active ? "active" : done ? "done" : "";
    const arrow = graph.directed ? `<path class="arrow ${edgeClass}" d="M ${right[0]} ${right[1]} L ${right[0] - 10 * ux + 4 * uy} ${right[1] - 10 * uy - 4 * ux} L ${right[0] - 10 * ux - 4 * uy} ${right[1] - 10 * uy + 4 * ux} Z"/>` : "";
    const label = weight === undefined ? "" : `<text class="edge-label" x="${(startX + endX) / 2 + 9 * uy}" y="${(startY + endY) / 2 - 9 * ux}" text-anchor="middle">${escapeHtml(weight)}</text>`;
    return `<line class="${edgeClass}" x1="${left[0]}" y1="${left[1]}" x2="${right[0]}" y2="${right[1]}"/>${arrow}${label}`;
  }).join("");
  const nodes = graph.nodes.map(([id, x, y, label]) => {
    const state = graph.active?.includes(id) ? "active" : graph.done?.includes(id) ? "done" : graph.dim?.includes(id) ? "dim" : "";
    return `<circle class="${state}" cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 5}" text-anchor="middle">${escapeHtml(label ?? id)}</text>`;
  }).join("");
  const labels = graph.nodes.map(([id, , , label]) => label ?? id);
  const groupLabels = (graph.labels ?? []).map(([name, x, y]) =>
    `<text class="graph-label" x="${x}" y="${y + 5}">${escapeHtml(name)}</text>`).join("");
  const edgeSummary = graph.edges.map(([from, to, weight]) => {
    const keys = [from + "|" + to, to + "|" + from];
    const highlighted = keys.some(key => graph.activeEdges?.includes(key) || graph.doneEdges?.includes(key));
    return (lookup.get(from)[3] ?? from) + (graph.directed ? " to " : " linked to ") + (lookup.get(to)[3] ?? to)
      + (weight === undefined ? "" : " weight " + weight) + (highlighted ? " highlighted" : "");
  });
  const groups = (graph.labels ?? []).map(([name]) => name).join(", ");
  const summary = (groups ? groups + ". " : "") + "Nodes " + labels.join(", ") + ". " + edgeSummary.join(", ");
  return `<svg class="graph" viewBox="0 0 480 211" role="img" aria-label="${escapeHtml(summary)}" xmlns="http://www.w3.org/2000/svg">${groupLabels}${edges}${nodes}</svg>`;
}

function activateTraces() {
  for (const holder of main.querySelectorAll("[data-trace]")) {
    const spec = TRACES[holder.dataset.trace];
    if (!spec) throw new Error("Missing trace: " + holder.dataset.trace);
    let index = -1;
    holder.innerHTML = `<section class="trace">
      <header class="trace-head">
        <h3>${escapeHtml(spec.title)}</h3>
        <p class="trace-input">${escapeHtml(spec.input)}</p>
        <p class="trace-question"><strong>${escapeHtml(spec.question)}</strong></p>
      </header>
      <div class="trace-body">
        <div class="trace-controls">
          <button type="button" class="button" data-act="previous">← Back</button>
          <span class="step-number"></span>
          <button type="button" class="button primary-button" data-act="next"></button>
          <button type="button" class="button" data-act="reset">Reset</button>
        </div>
        <p class="trace-caption" aria-live="polite"></p>
        <div class="trace-stage"></div>
      </div></section>`;
    const stage = holder.querySelector(".trace-stage");
    const caption = holder.querySelector(".trace-caption");
    const number = holder.querySelector(".step-number");
    const previous = holder.querySelector('[data-act="previous"]');
    const next = holder.querySelector('[data-act="next"]');
    const reset = holder.querySelector('[data-act="reset"]');
    function paint() {
      const step = spec.steps[index];
      const graph = step ? step.graph : spec.startGraph;
      const rows = step ? step.rows : spec.startRows;
      stage.innerHTML = (graph ? visualGraph(graph) : "") + visualRows(rows);
      if (step) {
        caption.innerHTML = `<strong>${escapeHtml(step.title)}.</strong> ${inlineCodeMarkup(step.text)}`;
      } else {
        caption.textContent = "";
      }
      number.textContent = index < 0 ? "Starting state" : (index + 1) + " / " + spec.steps.length;
      previous.disabled = index < 0;
      next.disabled = index === spec.steps.length - 1;
      next.textContent = index < 0 ? "Start →" : index === spec.steps.length - 1 ? "Finished" : "Next step →";
      reset.disabled = index < 0;
    }
    previous.addEventListener("click", () => { index--; paint(); if (previous.disabled) next.focus(); });
    next.addEventListener("click", () => { index++; paint(); if (next.disabled) previous.focus(); });
    reset.addEventListener("click", () => { index = -1; paint(); next.focus(); });
    paint();
  }
}

let previousView = "";
let renderedHash;

function clearExercisePreview() {
  main.querySelector(".exercise-preview")?.remove();
  main.querySelector(".drill-details.is-target")?.classList.remove("is-target");
}

function showExerciseAtTop(target) {
  const card = target.closest(".code-example") || target;
  const preview = card.cloneNode(true);
  preview.classList.add("exercise-preview");

  if (target !== card) {
    for (const drill of preview.querySelectorAll(".drill-details")) {
      if (drill.id === target.id) preview.querySelector("h3").after(drill);
      else drill.remove();
    }
  }
  preview.removeAttribute("id");
  for (const element of preview.querySelectorAll("[id]")) element.removeAttribute("id");
  main.querySelector(".lesson").prepend(preview);
  return preview;
}

function rememberScroll() {
  try {
    history.replaceState({ ...history.state, studyScrollY: window.scrollY }, "");
  } catch {
    // Some file previews restrict history state. The link still works there.
  }
}

function pageForRoute(route) {
  const [page] = route.split("/");
  if (page.startsWith("t-")) return "theory";
  if (page.startsWith("p-")) return "programming";
  return Object.hasOwn(pageFiles, page) ? page : null;
}

function pageUrl(page, route) {
  const file = pageFiles[page];
  return route === page ? file : file + "?view=" + encodeURIComponent(route);
}

function linkOtherPages() {
  for (const anchor of main.querySelectorAll('a[href^="#"]')) {
    const route = anchor.getAttribute("href").slice(1);
    const page = pageForRoute(route);
    if (page && page !== documentPage) {
      anchor.setAttribute("href", pageUrl(page, route));
      anchor.dataset.studyRoute = "";
    }
  }
}

function navigate() {
  const currentHash = location.hash;
  if (currentHash === renderedHash) return;
  renderedHash = currentHash;
  clearExercisePreview();
  const route = !currentHash || currentHash === "#main"
    ? new URLSearchParams(location.search).get("view") || documentPage
    : currentHash.slice(1);
  const active = pageForRoute(route) || documentPage;
  if (active !== documentPage) {
    // Bookmarks from the single-page guide still open their original section.
    location.replace(pageUrl(active, route));
    return;
  }
  let [page, subsection, category] = route.split("/");
  if (page === "p-drills" && subsection?.startsWith("drill-")) {
    const drill = CODING_DRILLS.find(drill => "drill-" + drill.id === subsection);
    if (drill) {
      [page, subsection] = drillRoute(drill).split("/");
    }
  }
  const entries = active === "theory" ? THEORY : active === "programming" ? PROGRAMMING : [];
  const lesson = entries.find(entry => entry.id === page) || entries[0];
  for (const item of document.querySelectorAll("[data-page]")) {
    if (item.dataset.page === active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }
  const tab = subsection === "programming" ? "programming" : "theory";
  const key = lesson ? lesson.id : active + "-" + tab;
  if (key !== previousView) {
    if (lesson) renderLesson(active, lesson, entries);
    else if (active === "reference") renderReference(tab);
    else if (active === "practice") renderPractice(tab);
    else if (active === "sources") renderSources();
    else renderStart();
    linkOtherPages();
    activateTraces();
    if (lesson) activateQuizzes(lesson);
    window.Prism?.highlightAllUnder(main);
    const title = main.querySelector("h1")?.textContent;
    document.title = active === "start" ? "COMP2521 Comprehensive Study Guide" : title + " · COMP2521 Study Guide";
    previousView = key;
  }

  const savedScroll = history.state?.studyScrollY;
  let target = lesson && subsection ? document.getElementById(subsection) : null;
  if (active === "reference" && category) {
    const section = document.getElementById("reference-" + category);
    if (section && !section.hidden) target = section;
  }
  const showExerciseFirst = target?.matches(".drill-details, .code-example") &&
    document.documentElement.classList.contains("stacked-layout");
  const drillSelected = target?.matches(".drill-details");
  if (drillSelected) {
    target.open = true;
    target.classList.add("is-target");
  }
  const preview = showExerciseFirst ? showExerciseAtTop(target) : null;
  if (drillSelected && !Number.isFinite(savedScroll)) {
    (preview || target).querySelector("summary").focus({ preventScroll: true });
  }
  requestAnimationFrame(() => {
    if (location.hash !== currentHash) return;
    if (Number.isFinite(savedScroll)) window.scrollTo(0, savedScroll);
    else if (target && !showExerciseFirst) {
      if (active === "reference") target.querySelector("h2").focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    } else window.scrollTo(0, 0);
  });
}

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
document.addEventListener("click", event => {
  const anchor = event.target.closest('a[href^="#"], a[data-study-route], a[data-page]');
  if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (anchor.href !== location.href) rememberScroll();
});
window.addEventListener("popstate", navigate);
window.addEventListener("hashchange", navigate);
window.addEventListener("pageshow", event => {
  const savedScroll = history.state?.studyScrollY;
  if (event.persisted && Number.isFinite(savedScroll)) window.scrollTo(0, savedScroll);
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
navigate();
