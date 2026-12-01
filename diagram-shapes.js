const weightNodes = [["A", 72, 104], ["B", 191, 36], ["C", 195, 153], ["D", 370, 91]];
const mstNodes = [["A", 66, 111], ["B", 167, 55], ["C", 286, 34], ["D", 402, 108], ["E", 282, 170]];
const mstEdges = [["A","B",2],["B","C",6],["C","D",1],["D","E",5],["B","E",3],["A","E",4]];

function heapPicture(items, hot = [], settled = []) {
  const coordinates = [[240,28],[140,88],[344,88],[80,150],[190,150],[296,150],[401,150]];
  const nodes = items.slice(0, coordinates.length).map((key,index) => [String(index), ...coordinates[index], String(key)]);
  const edges = nodes.slice(1).map((item,index) => [String(Math.floor(index/2)), item[0]]);
  return diagram(nodes, edges, {active: hot.map(String), done: settled.map(String)});
}
