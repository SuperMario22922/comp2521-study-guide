const TRACES = {};

function trace(id, title, question, input, steps, startRows = [], startGraph = null) {
  const firstPicture = steps[0].graph;
  if (startGraph === null && firstPicture) {
    startGraph = diagram(firstPicture.nodes, firstPicture.edges, { directed: firstPicture.directed });
  }
  TRACES[id] = { title, question, input, steps, startRows, startGraph };
}

function r(label, values, active = [], done = [], dim = []) {
  return { label, values: Array.isArray(values) ? values : [values], active, done, dim };
}

function s(title, text, rows = [], graph = null) {
  return { title, text, rows, graph };
}

function diagram(nodes, edges, options = {}) {
  return { nodes, edges, ...options };
}

function range(length) {
  return Array.from({ length }, (_, index) => index);
}

const list3 = [["4", 105, 90], ["7", 230, 90], ["9", 355, 90]];
const listEdges = [["4", "7"], ["7", "9"]];
const emptyListPicture = diagram([], [], { directed: true, emptyLabel: "No nodes linked yet" });
const listEnds = (first, last) => [r("first", first), r("last", last)];

trace("list-build", "Add the first two nodes to a list", "After adding 4, which node should first and last point to? What changes when you add 7?", "ListNew() makes an empty list. The first and last pointers tell you where the list starts and ends. Both start at NULL, meaning they point to no node. Add a node holding 4, then one holding 7.", [
  s("Create node 4", "newNode(4) makes a separate node. Nothing in the list points to it yet.", listEnds("NULL", "NULL"), diagram(list3.slice(0, 1), [], {active: ["4"]})),
  s("Point first to 4", "4 becomes the start of the list. The last pointer still needs to be set.", [r("first", 4, [0]), r("last", "NULL")], diagram(list3.slice(0, 1), [], {active: ["4"]})),
  s("Point last to 4", "4 is the only node, so it is both ends of the list.", [r("first", 4), r("last", 4, [0])], diagram(list3.slice(0, 1), [], {done: ["4"]})),
  s("Create node 7", "7 exists on its own. You still reach only 4 by walking from first.", listEnds(4, 4), diagram(list3.slice(0, 2), [], {directed: true, active: ["7"]})),
  s("Link node 7", "Set node 4’s next pointer to 7. The arrow shows the new link. The last pointer still points to 4.", listEnds(4, 4), diagram(list3.slice(0, 2), listEdges.slice(0, 1), {directed: true, activeEdges: ["4|7"]})),
  s("Move last", "Point last to 7. Leave first at 4 so you can still walk through the whole list.", [r("first", 4), r("last", 7, [0])], diagram(list3.slice(0, 2), listEdges.slice(0, 1), {directed: true, done: ["4", "7"]})),
], listEnds("NULL", "NULL"), emptyListPicture);

