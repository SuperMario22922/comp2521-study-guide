trace("append-list", "Add a node to the end of a list", "What two pointer changes turn this into the list 4 → 7 → 9?", "The list holds 4 and 7. A new node holding 9 has been created on its own.", [
  s("Link 7 to 9", "Set the old last node’s next to 9. Now you can walk to 9 from first, but last still points to 7.", listEnds(4, 7), diagram(list3, listEdges, {directed: true, activeEdges: ["7|9"]})),
  s("Update the tail", "Point last at 9. Its next is NULL, so the list ends here.", [r("first", 4), r("last", 9, [0])], diagram(list3, listEdges, {directed: true, done: ["4", "7", "9"]})),
], listEnds(4, 7), diagram(list3, listEdges.slice(0, 1), {directed: true}));

const countListNodes = [["4", 60, 90], ["7", 176, 90], ["9", 292, 90], ["NULL", 408, 90]];
const countListEdges = [...listEdges, ["9", "NULL"]];
const countList = (active = [], done = []) => diagram(countListNodes, countListEdges, {directed: true, active, done});
const listCounts = (returns, active = []) => [
  r("Call on", [4, 7, 9, "NULL"]),
  r("Returns", returns, active),
];
trace("recursion", "Count a list one node at a time", "What count does each call give back, starting at NULL and working back to node 4?", "A call is one use of the counting function. Each node asks the function to count from the next node, then adds 1 for itself. NULL marks the end of the list and counts as 0. A dash means there’s no answer yet.", [
  s("Go to the end", "The calls on 4, 7 and 9 each wait for an answer from the next node.", listCounts(["—", "—", "—", "—"]), countList(["NULL"])),
  s("The empty list returns 0", "There is nothing to count at NULL. Give 0 back to the call at 9.", listCounts(["—", "—", "—", 0], [3]), countList(["NULL"])),
  s("Node 9 returns 1", "It adds 1 for itself to the 0 it received.", listCounts(["—", "—", 1, 0], [2]), countList(["9"], ["NULL"])),
  s("Node 7 returns 2", "It adds 1 for itself to the 1 it received.", listCounts(["—", 2, 1, 0], [1]), countList(["7"], ["9", "NULL"])),
  s("Node 4 returns 3", "It adds 1 for itself to the 2 it received. That is the count for the whole list.", listCounts([3, 2, 1, 0], [0]), countList(["4"], ["7", "9", "NULL"])),
], listCounts(["—", "—", "—", "—"]), countList());

const starsByRound = [["No stars"], ["*"], ["*", "*"], ["*", "*", "*"]];
function starRounds(round, total) {
  return [
    ...starsByRound.map((stars, i) => r("Round " + i, i <= round ? stars : "Waiting", i === round ? range(stars.length) : [])),
    r("Total stars", total),
  ];
}
trace("loop-work", "Count the work in a nested loop", "How many times does the print line inside the inner loop run altogether?", "A round means one time through the outer loop. Its counter goes through 0, 1, 2 and 3. The inner loop repeats that many times and prints one star (*) each time. For example, when the counter is 2, the inner loop prints two stars.", [
  s("Round 0 prints nothing", "The first round has number 0, so it adds zero stars.", starRounds(0, 0)),
  s("Round 1 prints one star", "Add that to the total. You have printed one star so far.", starRounds(1, 1)),
  s("Round 2 prints two stars", "Add two more. The new total is `1 + 2 = 3`.", starRounds(2, 3)),
  s("Round 3 prints three stars", "The total is `0 + 1 + 2 + 3 = 6`. Each star came from one run of the print line, so that line ran 6 times. With n rounds, the same pattern adds up to `O(n²)`.", starRounds(3, 6)),
], starRounds(-1, 0));

const searchArray = [2, 4, 7, 9, 12, 16, 21];
trace("binary", "Find 16 with binary search", "Which values will you compare with 16, and what index will you return?", "An index is an item’s position in the array, counting from 0. Start with the whole sorted array. At each check, look at the middle value of the part you are still searching.", [
  s("Check the middle value", "16 is bigger than 9. You can rule out 9 and all the values to its left.", [r("Array", searchArray, [3])]),
  s("Check the right half", "The middle of the remaining values 12, 16 and 21 is 16. You found it.", [r("Array", searchArray, [5], [], [0, 1, 2, 3])]),
  s("Return index 5", "Count from index 0 in the original array. The numbers you ruled out kept their positions.", [r("Array", searchArray, [], [5], [0, 1, 2, 3])]),
], [r("Array", searchArray)]);

const sortingStart = [4, 2, 1, 3];

function selectionSteps() {
  const items = [...sortingStart];
  const steps = [];
  for (let left = 0; left < items.length - 1; left++) {
    let minimum = left;
    for (let index = left + 1; index < items.length; index++) {
      if (items[index] < items[minimum]) minimum = index;
    }
    steps.push(s("Find the smallest remaining value", items[minimum] + " is the smallest in the remaining section.", [r("Array", [...items], [minimum], range(left))]));
    [items[left], items[minimum]] = [items[minimum], items[left]];
    steps.push(s("Fix the next slot", minimum === left ? "The smallest remaining item was already in place." : "Swap the minimum into the first unsorted slot.", [r("Array", [...items], [], range(left + 1))]));
  }
  steps.push(s("Done", "The final remaining item is already in place.", [r("Array", items, [], range(items.length))]));
  return steps;
}

function bubbleSteps() {
  const items = [...sortingStart];
  const steps = [];
  for (let right = items.length - 1; right > 0; right--) {
    let changed = false;
    for (let left = 0; left < right; left++) {
      const a = items[left], b = items[left + 1];
      const pair = [left, left + 1];
      const fixed = range(items.length).slice(right + 1);
      steps.push(s("Compare " + a + " and " + b, a > b ? a + " is bigger, so this pair needs a swap." : "The pair is already in order. Move to the next pair.", [r("Array", [...items], pair, fixed)]));
      if (a <= b) continue;
      [items[left], items[left + 1]] = [b, a];
      changed = true;
      steps.push(s("Swap " + a + " and " + b, a + " moves one slot to the right.", [r("Array", [...items], pair, fixed)]));
    }
    steps.push(s("End of scan", changed ? "The largest remaining value has reached the end of this scan." : "No swaps were needed, so the sort can stop.", [r("Array", [...items], [], changed ? range(items.length).filter(index => index >= right) : range(items.length))]));
    if (!changed) break;
  }
  return steps;
}

function insertionSteps() {
  const items = [...sortingStart];
  const steps = [];
  for (let index = 1; index < items.length; index++) {
    const key = items[index];
    let hole = index;
    const snapshot = [...items];
    snapshot[hole] = "hole";
    steps.push(s("Lift " + key, "Find a slot for the lifted value by looking left through the sorted part.", [r("Array", snapshot, [hole], range(index)), r("Held value", key)]));
    while (hole > 0 && items[hole - 1] > key) {
      const larger = items[hole - 1];
      const beforeShift = [...items];
      beforeShift[hole] = "hole";
      steps.push(s("Compare " + larger + " and " + key, larger + " is bigger than the held value, so it needs to move right.", [r("Array", beforeShift, [hole - 1, hole]), r("Held value", key)]));
      items[hole] = larger;
      hole--;
      const afterShift = [...items];
      afterShift[hole] = "hole";
      steps.push(s("Shift " + larger + " one slot right", "The gap has moved one slot to the left.", [r("Array", afterShift, [hole, hole + 1]), r("Held value", key)]));
    }
    if (hole > 0) {
      const beforeInsert = [...items];
      beforeInsert[hole] = "hole";
      steps.push(s("Check the value to the left", items[hole - 1] + " can stay to the left of " + key + ". The gap is in the right place.", [r("Array", beforeInsert, [hole - 1, hole]), r("Held value", key)]));
    }
    items[hole] = key;
    steps.push(s("Put " + key + " in the gap", "The sorted part on the left grows by one.", [r("Array", [...items], [hole], range(index + 1)), r("Held value", "—")]));
  }
  return steps;
}

trace("selection", "Selection sort", "Which value goes into the first slot after one pass?", "One pass means looking through the unsorted items once. Find the smallest and swap it into the first slot of that part.", selectionSteps(), [r("Array", sortingStart)]);
trace("bubble", "Bubble-up sort", "Where does 4 end up after the first pass?", "Compare neighbours from left to right and swap them when the bigger value is on the left. One pass means going across the unsorted part once.", bubbleSteps(), [r("Array", sortingStart)]);
trace("insertion", "Insertion sort", "Where does 2 go after you insert it into the sorted part?", "Treat the first item, 4, as already sorted on its own. Pick up 2, shift any larger item right, and put 2 into the gap.", insertionSteps(), [r("Array", sortingStart, [], [0]), r("Held value", "—")]);
trace("merge-top-down", "Top-down merge sort", "What does the left half become by the time you start sorting the right half?", "Start with one group. Split it into two and work on the left half first. With an odd number of items, the course version puts the middle item in the left half. A group of one is already sorted.", [
  s("Split the whole array", "The middle item, 1, stays at the end of the left half. Put the right half aside while you sort the left.", [r("Groups", ["[4, 2, 1]", "[3, 7]"], [0])]),
  s("Split the left half", "The left half splits into [4, 2] and [1]. Work on [4, 2] first.", [r("Groups", ["[4, 2]", "[1]", "[3, 7]"], [0])]),
  s("Split [4, 2]", "Each of these one-item groups is already sorted.", [r("Groups", ["[4]", "[2]", "[1]", "[3, 7]"], [0, 1])]),
  s("Merge [4] and [2]", "Take 2 first because it is smaller. Then take the remaining 4.", [r("Groups", ["[2, 4]", "[1]", "[3, 7]"], [0])]),
  s("Finish the first half", "Merge [2, 4] with [1] by taking 1, then 2, then 4. The entire left half is sorted. The right half is still waiting.", [r("Groups", ["[1, 2, 4]", "[3, 7]"], [], [0])]),
  s("Split the right half", "Now work on [3, 7]. It splits into two groups of one, so both are ready to merge.", [r("Groups", ["[1, 2, 4]", "[3]", "[7]"], [1, 2], [0])]),
  s("Finish the right half", "Take 3, then 7. Both halves are now sorted.", [r("Groups", ["[1, 2, 4]", "[3, 7]"], [], [0, 1])]),
  s("Merge the two halves", "Take 1 and 2 from the left, 3 from the right, 4 from the left, then the remaining 7. The whole array is sorted.", [r("Groups", ["[1, 2, 3, 4, 7]"], [], [0])]),
], [r("Groups", ["[4, 2, 1, 3, 7]"])]);
trace("merge", "Bottom-up merge sort", "What sorted groups will you have after one pass?", "Each item starts in a group by itself. A pass goes from left to right, joining each pair of neighbouring groups into one sorted group. A group with no partner waits for the next pass.", [
  s("Pass 1 · merge [4] and [2]", "Take 2, then 4. The first pair is now one sorted group.", [r("Groups", ["[2, 4]", "[1]", "[3]", "[7]"], [0])]),
  s("Pass 1 · merge [1] and [3]", "Take 1, then 3. This finishes pass 1. The 7 has no partner and stays in its own group.", [r("Groups", ["[2, 4]", "[1, 3]", "[7]"], [1])]),
  s("Pass 2 · merge the groups of two", "Take 1, then 2, then 3, then 4. The 7 stays by itself for one more pass.", [r("Groups", ["[1, 2, 3, 4]", "[7]"], [0])]),
  s("Pass 3 · merge the last two groups", "Now there is one sorted group covering the whole input.", [r("Groups", ["[1, 2, 3, 4, 7]"], [], [0])]),
], [r("Groups", ["[4]", "[2]", "[1]", "[3]", "[7]"])]);
const quickInput = [4, 7, 8, 2, 1, 6];
function quickRows(array, pivot = "—", focus = [], fixed = []) {
  return [r("Index", range(array.length)), r("Array", array, focus, fixed), r("Pivot", pivot)];
}
trace("quick", "Naïve quicksort · take the first value", "Where does 4 move on the first partition? What does the array look like at that point?", "Take the first value as the pivot. Partition means putting smaller values to its left and larger ones to its right. The pivot then stays in that slot.", [
  s("Pick 4 as the pivot", "4 is the first value in this part of the array.", quickRows(quickInput, 4, [0])),
  s("Scan inwards and stop at 7 and 1", "The left scan starts at 7 and stops there because 7 is bigger than 4. The right scan starts at 6, passes it, and stops at 1 because 1 is smaller than 4.", quickRows(quickInput, 4, [1, 4])),
  s("Swap 7 and 1", "The smaller value moves to the left and the larger value moves to the right.", quickRows([4, 1, 8, 2, 7, 6], 4, [1, 4])),
  s("Scan again and stop at 8 and 2", "Start scanning from the last swap positions. The left scan goes past 1 and stops at 8. The right scan goes past 7 and stops at 2.", quickRows([4, 1, 8, 2, 7, 6], 4, [2, 3])),
  s("Swap 8 and 2", "8 moves right and 2 moves left. The pivot stays where it was.", quickRows([4, 1, 2, 8, 7, 6], 4, [2, 3])),
  s("Find the pivot’s final slot", "The scans meet at 8. It is bigger than 4, so the pivot belongs one slot to its left, where 2 is now.", quickRows([4, 1, 2, 8, 7, 6], 4, [2, 3])),
  s("Swap 4 and 2", "The pivot is now at index 2. Its slot is finished.", quickRows([2, 1, 4, 8, 7, 6], 4, [], [2])),
  s("Check where 2 belongs in [2, 1]", "Use 2 as the pivot. Both scans start at the slot holding 1. Since 1 is smaller than the pivot, that slot is where 2 belongs.", quickRows([2, 1, 4, 8, 7, 6], 2, [0, 1], [2])),
  s("Swap 2 and 1", "The left part is sorted.", quickRows([1, 2, 4, 8, 7, 6], 2, [], [0, 1, 2])),
  s("Check where 8 belongs in [8, 7, 6]", "Use 8 as the pivot. The left scan passes 7 and meets the right scan at 6. Since 6 is smaller than the pivot, that slot is where 8 belongs.", quickRows([1, 2, 4, 8, 7, 6], 8, [3, 5], [0, 1, 2])),
  s("Swap 8 and 6", "8 is in its final slot. That leaves [6, 7] to check.", quickRows([1, 2, 4, 6, 7, 8], 8, [], [0, 1, 2, 5])),
  s("Finish the last pair [6, 7]", "Use 6 as the pivot. The scans meet at 7. Step left and 6 stays in its slot. The whole array is sorted.", quickRows([1, 2, 4, 6, 7, 8], 6, [], range(6))),
], quickRows(quickInput));

trace("quick-median-of-three", "Median-of-three quicksort · choose from three values", "Which value is the first pivot, and where does it end up after partitioning?", "Look at the first, middle and last slots. With an even number of items, use the earlier of the two middle slots. The median is the middle value of those three when you put them in order.", [
  s("Read the three candidates", "The candidates are 4 at index 0, 8 at index 2 and 6 at index 5. In order, they are 4, 6, 8. The pivot will be 6.", quickRows(quickInput, 6, [0, 2, 5])),
  s("Compare middle with first", "The middle value, 8, is bigger than the first value, 4. This pair needs a swap.", quickRows(quickInput, 6, [0, 2])),
  s("Swap 8 and 4", "8 moves to the first slot and 4 moves to the middle slot.", quickRows([8, 7, 4, 2, 1, 6], 6, [0, 2])),
  s("Compare first with last", "8 is now first and is bigger than the last value, 6. This pair needs a swap.", quickRows([8, 7, 4, 2, 1, 6], 6, [0, 5])),
  s("Swap 8 and 6", "The pivot, 6, moves to the front. 8 moves to the last slot.", quickRows([6, 7, 4, 2, 1, 8], 6, [0, 5])),
  s("Check middle against first again", "4 is smaller than 6, so keep them where they are. The three slots now hold the smallest in the middle, the pivot first, and the largest last.", quickRows([6, 7, 4, 2, 1, 8], 6, [0, 2])),
  s("Scan inwards and stop at 7 and 1", "The left scan stops at 7. The right scan skips 8 and stops at 1.", quickRows([6, 7, 4, 2, 1, 8], 6, [1, 4])),
  s("Swap 7 and 1", "7 moves right and 1 moves left. The pivot stays where it was.", quickRows([6, 1, 4, 2, 7, 8], 6, [1, 4])),
  s("Find the pivot’s final slot", "The scans meet at 7. Since 7 is bigger than 6, the pivot belongs in the slot just to its left, where 2 is now.", quickRows([6, 1, 4, 2, 7, 8], 6, [3, 4])),
  s("Swap 6 and 2", "The pivot is now at index 3. Its slot is finished.", quickRows([2, 1, 4, 6, 7, 8], 6, [], [3])),
  s("Check where 2 belongs in [2, 1, 4]", "2 is the median of those three values and is already first. The scans meet at 4. Since 4 is bigger than 2, the pivot belongs one slot to the left, where 1 is now.", quickRows([2, 1, 4, 6, 7, 8], 2, [1, 2], [3])),
  s("Swap 2 and 1", "The left part is sorted.", quickRows([1, 2, 4, 6, 7, 8], 2, [], [0, 1, 2, 3])),
  s("Sort the right part [7, 8]", "For two items, the first slot is also the middle slot. The pivot is 7 and the partition keeps it in place.", quickRows([1, 2, 4, 6, 7, 8], 7, [], range(6))),
], quickRows(quickInput));
const radixInput = ["31", "12", "21", "04"];
const afterOnes = ["31", "21", "12", "04"];
function radixRows(array, buckets = {}, done = []) {
  return [r("Array", array, [], done), ...range(5).map(digit => r("Bucket " + digit, buckets[digit] ?? []))];
}
trace("radix", "Sort by the ones digit, then the tens digit", "What order is the array in after you sort by the ones digit?", "A bucket is a group for numbers with the same digit. For the first pass, use the rightmost digit. Keep numbers in the order they arrive in each bucket, then collect buckets from lowest to highest.", [
  s("Fill buckets by the ones digit", "31 and 21 both end in 1. Put 31 in bucket 1 first because it appeared first.", radixRows(radixInput, {1: ["31", "21"], 2: ["12"], 4: ["04"]})),
  s("Collect the ones buckets", "Read bucket 1, then 2, then 4. Clear the buckets for the next pass.", radixRows(afterOnes)),
  s("Fill buckets by the tens digit", "Use the new array order when you put numbers in the buckets again.", radixRows(afterOnes, {0: ["04"], 1: ["12"], 2: ["21"], 3: ["31"]})),
  s("Collect the tens buckets", "Collect in bucket order again. The whole array is now sorted.", radixRows(["04", "12", "21", "31"], {}, [0, 1, 2, 3])),
], radixRows(radixInput));

const stackQueueRows = (stack, queue, removed = []) => [
  r("Stack (take right)", stack), r("Queue (take left)", queue), r("Taken (stack, queue)", removed),
];
trace("stack-queue", "Remove an item from a stack and a queue", "Which item comes out of each one first?", "Start with an empty stack and queue. Add A, then B, then C to both. The picture puts the stack’s top on the right and the queue’s front on the left.", [
  s("Add A", "A is the only item in both.", stackQueueRows(["A"], ["A"])),
  s("Add B and C", "C is now at the top of the stack. A is still at the front of the queue.", stackQueueRows(["A", "B", "C"], ["A", "B", "C"])),
  s("Take one from each", "The stack takes C, the newest item. The queue takes A, the oldest item.", stackQueueRows(["A", "B"], ["B", "C"], ["C", "A"])),
], stackQueueRows([], []));

const treeNodes = [["8", 240, 31], ["3", 130, 91], ["11", 350, 91], ["1", 70, 153], ["6", 190, 153], ["13", 409, 153]];
const treeEdges = [["8", "3"], ["8", "11"], ["3", "1"], ["3", "6"], ["11", "13"]];

trace("traversals", "Four ways to visit the same tree", "Which way visits the keys from smallest to largest? When does it visit the root?", "Run each traversal on the same binary search tree. The order row shows the keys as that traversal would visit them.", [
  s("Preorder", "Visit each node before either child.", [r("Order", [8, 3, 1, 6, 11, 13], [0])], diagram(treeNodes, treeEdges, {active: ["8"]})),
  s("Inorder", "Visit left, then root, then right. The keys come out sorted in a BST.", [r("Order", [1, 3, 6, 8, 11, 13], [], [0, 1, 2, 3, 4, 5])], diagram(treeNodes, treeEdges, {active: ["8"]})),
  s("Postorder", "Visit both children before the root.", [r("Order", [1, 6, 3, 13, 11, 8], [5])], diagram(treeNodes, treeEdges, {active: ["8"]})),
  s("Level order", "Use a queue to visit all nodes at one depth before going deeper.", [r("Order", [8, 3, 11, 1, 6, 13], [1, 2])], diagram(treeNodes, treeEdges, {active: ["3", "11"]})),
], [r("Order", [])], diagram(treeNodes, treeEdges));
trace("bst", "Find a key in a BST", "Starting at 8, which nodes do you check to find 6?", "At each node, go left if the key you want is smaller, or right if it is larger.", [
  s("Check the root", "6 is smaller than 8. Only the left branch can contain it.", [r("Checked", [8], [0])], diagram(treeNodes, treeEdges, {active: ["8"], activeEdges: ["8|3"]})),
  s("Check 3", "6 is larger than 3. Go to its right child.", [r("Checked", [8, 3], [1])], diagram(treeNodes, treeEdges, {active: ["3"], done: ["8"], activeEdges: ["3|6"]})),
  s("Found 6", "The search visited one path. Other branches were skipped by the ordering rule.", [r("Checked", [8, 3, 6], [], [2])], diagram(treeNodes, treeEdges, {done: ["8", "3", "6"]})),
], [r("Checked", [])]);
trace("rotation", "Right rotation with a middle subtree", "Where should node 6 end up when 4 rises above 8?", "8 has left child 4. The right child of 4 is 6.", [
  s("Before rotation", "4 is the left child to promote. The key 6 is between 4 and 8.", [], diagram([["8", 285, 33], ["4", 174, 95], ["6", 230, 156]], [["8", "4"], ["4", "6"]], {active: ["4", "6"]})),
  s("Bring 4 up", "The old root 8 becomes the right child of 4. Key 6 belongs on the left of 8.", [], diagram([["4", 185, 33], ["8", 295, 94], ["6", 240, 155]], [["4", "8"], ["8", "6"]], {activeEdges: ["8|6"], done: ["4"]})),
]);
trace("avl", "Fix an AVL tree that leans left, then right", "Which node do you rotate first, and which key ends up at the top?", "After inserting 30, 10 and 20, the path from 30 to 20 goes left, then right. The tree is too tall on the left of 30.", [
  s("Find the bend", "30 is heavy on the left, whose heavy route bends right to 20.", [], diagram([["30", 290, 27], ["10", 170, 88], ["20", 225, 153]], [["30", "10"], ["10", "20"]], {active: ["30"]})),
  s("Rotate left at 10", "20 becomes the left child of 30. The heavy route now goes left twice.", [], diagram([["30", 290, 27], ["20", 194, 88], ["10", 105, 153]], [["30", "20"], ["20", "10"]], {active: ["20"]})),
  s("Rotate right at 30", "20 is now the local root, with 10 to the left and 30 to the right.", [], diagram([["20", 240, 38], ["10", 155, 117], ["30", 325, 117]], [["20", "10"], ["20", "30"]], {done: ["20", "10", "30"]})),
]);

const graphNodes = [["A", 63, 88], ["B", 192, 35], ["C", 192, 144], ["D", 350, 88], ["E", 441, 146]];
const graphEdges = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["D", "E"]];
const arrows = [["0", 85, 80], ["1", 226, 125], ["2", 365, 80]];
const arrowEdges = [["0", "2"], ["1", "2"]];

trace("graph-form", "Store the same arrows in a table and a list", "Which boxes in row 0 get a 1? Which vertex numbers belong in 0’s list?", "Look at the arrows that leave 0. A matrix row uses a box for every possible destination. A list stores the destinations that actually have an arrow.", [
  s("Write matrix row 0", "Read columns 0, 1 and 2. Only column 2 gets a 1 because the only arrow from 0 goes to 2.", [r("Column", [0, 1, 2]), r("Matrix row 0", [0, 0, 1], [2]), r("List for 0", "Waiting")], diagram(arrows, arrowEdges, {directed: true, activeEdges: ["0|2"]})),
  s("Write the list for 0", "The list only stores destinations you can go to from 0. This one has a single entry, 2.", [r("Column", [0, 1, 2]), r("Matrix row 0", [0, 0, 1]), r("List for 0", [2], [0])], diagram(arrows, arrowEdges, {directed: true, activeEdges: ["0|2"]})),
], [r("Column", [0, 1, 2]), r("Matrix row 0", ["?", "?", "?"]), r("List for 0", "Waiting")]);

const bfsRows = (queue, one = [], two = [], three = []) => [
  r("Queue (take left)", queue), r("1 edge from A", one), r("2 edges from A", two), r("3 edges from A", three),
];
trace("bfs", "Find vertices one edge away, then two", "How many edges does the shortest path from A to D take? Which vertex first leads you to D?", "A line is an edge. A neighbour is a vertex one edge away. Start at A and check neighbours alphabetically. In the queue, take the next vertex from the left and add newly found vertices on the right.", [
  s("Take A out of the queue", "The queue is empty. The highlighted edges show the two neighbours you’re about to check.", bfsRows([]), diagram(graphNodes, graphEdges, {active: ["A"], activeEdges: ["A|B", "A|C"]})),
  s("Add B and C", "Both are new and one edge away from A. Put B in the queue first, then C.", bfsRows(["B", "C"], ["B", "C"]), diagram(graphNodes, graphEdges, {done: ["A"], active: ["B", "C"], activeEdges: ["A|B", "A|C"]})),
  s("Take B out", "C is still waiting. B has an edge to D, which you haven’t seen yet.", bfsRows(["C"], ["B", "C"]), diagram(graphNodes, graphEdges, {done: ["A"], active: ["B"], activeEdges: ["B|D"]})),
  s("Add D behind C", "You found D using A → B → D. That takes two edges. C still comes out before D.", bfsRows(["C", "D"], ["B", "C"], ["D"]), diagram(graphNodes, graphEdges, {done: ["A", "B"], active: ["D"], activeEdges: ["B|D"]})),
  s("Take C out", "C also connects to D. D was marked when B added it, so do not add it again.", bfsRows(["D"], ["B", "C"], ["D"]), diagram(graphNodes, graphEdges, {done: ["A", "B", "C"], active: ["D"], activeEdges: ["C|D"]})),
  s("Take D out", "The queue is empty. From D you can see one new neighbour, E.", bfsRows([], ["B", "C"], ["D"]), diagram(graphNodes, graphEdges, {done: ["A", "B", "C"], active: ["D"], activeEdges: ["D|E"]})),
  s("Add E", "The new path through D puts E three edges from A.", bfsRows(["E"], ["B", "C"], ["D"], ["E"]), diagram(graphNodes, graphEdges, {done: ["A", "B", "C", "D"], active: ["E"], activeEdges: ["D|E"]})),
  s("Take E out and finish", "E adds no new neighbours. The queue is empty and the rows show how far each vertex is from A.", bfsRows([], ["B", "C"], ["D"], ["E"]), diagram(graphNodes, graphEdges, {done: ["A", "B", "C", "D", "E"]})),
], bfsRows(["A"]), diagram(graphNodes, graphEdges, {active: ["A"]}));

const dfsRows = (branch, seen) => [r("Current branch", branch), r("Found so far", seen)];
trace("dfs", "Follow one branch before trying the next", "Starting at A, which vertex do you reach immediately after B?", "Try neighbours in alphabetical order. Go as far as you can down one branch before going back to try another.", [
  s("Go from A to B", "B comes first when you check A’s neighbours.", dfsRows(["A", "B"], ["A", "B"]), diagram(graphNodes, graphEdges, {active: ["B"], done: ["A"], activeEdges: ["A|B"]})),
  s("Go from B to D", "B skips A because it has already been visited. B’s next neighbour is D.", dfsRows(["A", "B", "D"], ["A", "B", "D"]), diagram(graphNodes, graphEdges, {active: ["D"], done: ["A", "B"], activeEdges: ["B|D"]})),
  s("Try C from D", "C’s neighbours A and D are both already marked.", dfsRows(["A", "B", "D", "C"], ["A", "B", "D", "C"]), diagram(graphNodes, graphEdges, {active: ["C"], done: ["A", "B", "D"], activeEdges: ["C|D"]})),
  s("Go back to D", "The current branch no longer includes C. C stays in the list of vertices you’ve found.", dfsRows(["A", "B", "D"], ["A", "B", "D", "C"]), diagram(graphNodes, graphEdges, {active: ["D"], done: ["A", "B", "C"], activeEdges: ["C|D"]})),
  s("Try E from D", "E is D’s next unvisited neighbour. There is nowhere new to go from E.", dfsRows(["A", "B", "D", "E"], ["A", "B", "D", "C", "E"]), diagram(graphNodes, graphEdges, {active: ["E"], done: ["A", "B", "C", "D"], activeEdges: ["D|E"]})),
  s("Return to A and finish", "The other branch from A leads to C, which is already marked.", dfsRows([], ["A", "B", "D", "C", "E"]), diagram(graphNodes, graphEdges, {done: ["A", "B", "C", "D", "E"]})),
], dfsRows(["A"], ["A"]), diagram(graphNodes, graphEdges, {active: ["A"]}));
const eulerEdges = [["A","B"],["B","C"],["C","A"],["C","D"]];
const eulerRows = (degrees, path = []) => [r("Vertex", ["A", "B", "C", "D"]), r("Edges touching it", degrees), r("Route", path)];
trace("euler", "Use every edge once", "Can you walk every edge exactly once and finish at a different vertex? If so, give a route.", "The lines are the edges you must use. Start by counting how many edges touch each vertex.", [
  s("Find the odd counts", "A and B each touch two edges. C touches three and D touches one. C and D are the two ends of the route.", eulerRows([2, 2, 3, 1]), diagram(graphNodes.slice(0, 4), eulerEdges, {active:["C","D"]})),
  s("Walk from D to C", "Start at D, then go C → B → A → C. You have used all four edges once.", eulerRows([2, 2, 3, 1], ["D", "C", "B", "A", "C"]), diagram(graphNodes.slice(0, 4), eulerEdges, {doneEdges:["A|B","B|C","C|A","C|D"]})),
], eulerRows(["?", "?", "?", "?"]), diagram(graphNodes.slice(0, 4), eulerEdges));

const hamiltonianNodes = graphNodes.slice(0, 4);
const hamiltonianRows = (path, remaining) => [r("Route", path), r("Still to visit", remaining.length ? remaining : ["None"])];
trace("hamiltonian", "Visit every vertex once", "Can you visit every vertex exactly once? Can you also close the route into a cycle?", "This is the same graph as the Euler example. This time, keep track of the vertices you’ve visited.", [
  s("Start at D", "D has just one edge, so it must be an endpoint. That also rules out a Hamiltonian cycle. Try starting here and look for a path.", hamiltonianRows(["D"], ["A", "B", "C"]), diagram(hamiltonianNodes, eulerEdges, {active: ["D"]})),
  s("Go from D to C", "C is the only neighbour of D. You still need to visit A and B.", hamiltonianRows(["D", "C"], ["A", "B"]), diagram(hamiltonianNodes, eulerEdges, {done: ["D"], active: ["C"], doneEdges: ["C|D"]})),
  s("Try B next", "Both A and B are available from C. This route tries B first.", hamiltonianRows(["D", "C", "B"], ["A"]), diagram(hamiltonianNodes, eulerEdges, {done: ["D", "C"], active: ["B"], doneEdges: ["C|D", "B|C"]})),
  s("Finish at A", "B has an edge to A, the last unused vertex. D → C → B → A is a Hamiltonian path. A has no edge back to D, and D’s single edge rules out a cycle for any route.", hamiltonianRows(["D", "C", "B", "A"], []), diagram(hamiltonianNodes, eulerEdges, {done: ["D", "C", "B", "A"], doneEdges: ["C|D", "B|C", "A|B"]})),
], hamiltonianRows([], ["A", "B", "C", "D"]), diagram(hamiltonianNodes, eulerEdges));

const reverseNodes = [["0", 410, 82], ["1", 282, 48], ["2", 282, 137], ["3", 147, 48], ["4", 147, 137], ["5", 49, 48]];
const reverseEdges = [["1", "0"], ["2", "0"], ["3", "1"], ["4", "2"], ["5", "3"]];
const reverseRows = (queue, one = [], two = []) => [
  r("Queue (take left)", queue), r("1 edge to 0", one), r("2 edges to 0", two),
];
trace("reverse-bfs", "Find who can reach a target", "Which other vertices can get to 0 by following at most two arrows?", "Work backwards from 0. Start by looking for arrows that point into 0, then look for arrows into the vertices you found.", [
  s("Take 0 out and check its incoming arrows", "There are arrows into 0 from 1 and 2. Start with those two.", reverseRows([]), diagram(reverseNodes, reverseEdges, {directed: true, active: ["0"], activeEdges: ["1|0", "2|0"]})),
  s("Add 1 and 2 to the queue", "Each can get to 0 in one edge.", reverseRows([1, 2], [1, 2]), diagram(reverseNodes, reverseEdges, {directed: true, done: ["0"], active: ["1", "2"], activeEdges: ["1|0", "2|0"]})),
  s("Take 1 out and check its incoming arrow", "3 points to 1. Vertex 2 is still waiting in the queue.", reverseRows([2], [1, 2]), diagram(reverseNodes, reverseEdges, {directed: true, done: ["0"], active: ["1"], activeEdges: ["3|1"]})),
  s("Add 3 behind 2", "3 gets to 0 in two edges, through 1.", reverseRows([2, 3], [1, 2], [3]), diagram(reverseNodes, reverseEdges, {directed: true, done: ["0","1"], active: ["3"], activeEdges: ["3|1"]})),
  s("Take 2 out and check its incoming arrow", "4 points to 2. Vertex 3 is now first in the queue.", reverseRows([3], [1, 2], [3]), diagram(reverseNodes, reverseEdges, {directed: true, done: ["0","1"], active: ["2"], activeEdges: ["4|2"]})),
  s("Add 4 behind 3", "4 gets to 0 in two edges, through 2.", reverseRows([3, 4], [1, 2], [3, 4]), diagram(reverseNodes, reverseEdges, {directed: true, done: ["0","1","2"], active: ["3", "4"], activeEdges: ["4|2"]})),
  s("Stop at two edges", "Keep 1, 2, 3 and 4. Do not expand from 3 or 4. Starting at 5 would take three edges to get to 0.", reverseRows([], [1, 2], [3, 4]), diagram(reverseNodes, reverseEdges, {directed: true, done: ["1","2","3","4"], dim: ["5"]})),
], reverseRows([0]), diagram(reverseNodes, reverseEdges, {directed: true, active: ["0"]}));

const warNodes = [["0", 100, 82], ["1", 240, 82], ["2", 380, 82]];
const warEdges = [["0", "1"], ["1", "2"]];
const warRows = (canReachTwo, focus = []) => [
  r("Destination", [0, 1, 2]), r("From 0", [0, 1, canReachTwo], focus), r("From 1", [0, 0, 1]), r("From 2", [0, 0, 0]),
];
trace("warshall", "Find a new route through one stop", "If you can go through vertex 1, which box in the reachability table changes from 0 to 1?", "The table starts by recording direct edges only. Each row is a starting vertex. Each column is a destination. A 1 means you can get there.", [
  s("Check the two parts of the route", "0 can get to 1, and 1 can get to 2. The picture highlights those two arrows.", warRows(0, [1]), diagram(warNodes, warEdges, {directed:true, active:["1"], activeEdges:["0|1", "1|2"]})),
  s("Record the whole route", "0 can now get to 2 through 1. Set the box in row 0, column 2 to 1. Leave the original 1s in place.", warRows(1, [2]), diagram(warNodes, warEdges, {directed:true, doneEdges:["0|1", "1|2"]})),
], warRows(0));

const shortestEdges = [["A", "B", 4], ["A", "C", 1], ["B", "C", 2], ["B", "D", 1], ["C", "D", 5]];
const shortestRows = (cost, previous, changed = []) => [
  r("Vertex", ["A", "B", "C", "D"]), r("Cost from A", cost, changed), r("Previous stop", previous, changed),
];
trace("dijkstra", "Find the cheapest paths from A", "Going straight from A to B costs 4. Is there a cheaper way to get to B? What does it cost?", "The numbers on the edges are the costs. Start at A with cost 0. A cost of ∞ means you haven’t found a route yet.", [
  s("Check the routes through A", "Going from A to B costs `0 + 4 = 4`. Going from A to C costs `0 + 1 = 1`. The table still has ∞ for both.", shortestRows([0,"∞","∞","∞"], ["—","—","—","—"], [1,2]), diagram(weightNodes, shortestEdges, {active:["A"], activeEdges:["A|B","A|C"]})),
  s("Save costs for B and C", "Write 4 for B and 1 for C. Both have A as the previous stop. C has the cheapest cost among the vertices left to check.", shortestRows([0,4,1,"∞"], ["—","A","A","—"], [1,2]), diagram(weightNodes, shortestEdges, {done:["A"], active:["C"], activeEdges:["A|B","A|C"]})),
  s("Check the routes through C", "A → C → B costs `1 + 2 = 3`, which beats B’s saved cost of 4. A → C → D costs `1 + 5 = 6`, and D has no saved route yet.", shortestRows([0,4,1,"∞"], ["—","A","A","—"], [1,3]), diagram(weightNodes, shortestEdges, {done:["A"], active:["C"], activeEdges:["B|C","C|D"]})),
  s("Save the new costs for B and D", "Write 3 for B and 6 for D. The previous stop for both changes to C.", shortestRows([0,3,1,6], ["—","C","A","C"], [1,3]), diagram(weightNodes, shortestEdges, {done:["A","C"], active:["B"], activeEdges:["B|C","C|D"]})),
  s("Check the route through B to D", "B costs 3. Add the edge to D for 1, giving 4. The table still shows D’s old cost of 6.", shortestRows([0,3,1,6], ["—","C","A","C"], [3]), diagram(weightNodes, shortestEdges, {done:["A","C"], active:["B"], activeEdges:["B|D"]})),
  s("Save D’s cheaper route", "Write 4 for D and record B as the previous stop.", shortestRows([0,3,1,4], ["—","C","A","B"], [3]), diagram(weightNodes, shortestEdges, {done:["A","C","B"], active:["D"], activeEdges:["B|D"]})),
  s("Finish D", "To get the path to D, read its previous stops backwards, then reverse them. The route is A → C → B → D.", shortestRows([0,3,1,4], ["—","C","A","B"]), diagram(weightNodes, shortestEdges, {done:["A","B","C","D"], doneEdges:["A|C","B|C","B|D"]})),
], shortestRows([0,"∞","∞","∞"], ["—","—","—","—"]), diagram(weightNodes, shortestEdges, {active:["A"]}));

const kruskalRows = (groups, cost) => [r("Connected groups", groups), r("Total cost", cost)];
trace("kruskal", "Connect every vertex with Kruskal’s algorithm", "Which edges do you keep, and which edge do you skip because it would make a loop?", "Connect all five vertices at the lowest total cost. Start with no edges. Check the edges in order from cheapest to most expensive.", [
  s("Check C–D", "This is the cheapest edge, at cost 1. C and D are in separate groups.", kruskalRows(["A", "B", "C", "D", "E"], 0), diagram(mstNodes,mstEdges,{activeEdges:["C|D"]})),
  s("Keep C–D", "It costs 1 and joins two vertices that were separate.", kruskalRows(["A", "B", "C and D", "E"], 1), diagram(mstNodes,mstEdges,{doneEdges:["C|D"]})),
  s("Check A–B", "Cost 2 is next. A and B are still in separate groups.", kruskalRows(["A", "B", "C and D", "E"], 1), diagram(mstNodes,mstEdges,{doneEdges:["C|D"],activeEdges:["A|B"]})),
  s("Keep A–B", "It costs 2 and joins another pair. You now have two separate pairs.", kruskalRows(["A and B", "C and D", "E"], 3), diagram(mstNodes,mstEdges,{doneEdges:["C|D","A|B"]})),
  s("Check B–E", "Cost 3 is next. E has no connection to the group with B yet.", kruskalRows(["A and B", "C and D", "E"], 3), diagram(mstNodes,mstEdges,{doneEdges:["C|D","A|B"],activeEdges:["B|E"]})),
  s("Keep B–E", "E joins the group with A and B. The two groups still need a link between them.", kruskalRows(["A, B, E", "C and D"], 6), diagram(mstNodes,mstEdges,{doneEdges:["C|D","A|B","B|E"]})),
  s("Skip A–E", "A already gets to E through B. Adding A–E would make a loop, so the total cost stays at 6.", kruskalRows(["A, B, E", "C and D"], 6), diagram(mstNodes,mstEdges,{doneEdges:["C|D","A|B","B|E"],activeEdges:["A|E"]})),
  s("Check D–E", "Cost 5 is next. D and E belong to different groups.", kruskalRows(["A, B, E", "C and D"], 6), diagram(mstNodes,mstEdges,{doneEdges:["C|D","A|B","B|E"],activeEdges:["D|E"]})),
  s("Keep D–E and finish", "This connects the last two groups. The four green edges connect all five vertices for a total of 11.", kruskalRows(["A, B, C, D, E"], 11), diagram(mstNodes,mstEdges,{doneEdges:["C|D","A|B","B|E","D|E"]})),
], kruskalRows(["A", "B", "C", "D", "E"], 0));
const primRows = (tree, cost) => [r("Vertices in the tree", tree), r("Total cost", cost)];
trace("prim", "Connect every vertex with Prim’s algorithm", "Which edge do you take first from A? When can you finally take C–D, the cheapest edge on the map?", "Connect all five vertices at the lowest total cost. Start with just A. Each new edge must go from your tree to a vertex outside it.", [
  s("Compare the edges leaving A", "The choices are A–B for 2 and A–E for 4. A–B is cheaper. C–D has neither end in the tree yet.", primRows(["A"], 0), diagram(mstNodes,mstEdges,{active:["A"],activeEdges:["A|B","A|E"]})),
  s("Add B", "Take A–B for 2. B is now in the tree.", primRows(["A", "B"], 2), diagram(mstNodes,mstEdges,{done:["A","B"],doneEdges:["A|B"]})),
  s("Compare the edges leaving A and B", "The choices are B–E for 3, A–E for 4 and B–C for 6. B–E is cheapest.", primRows(["A","B"], 2), diagram(mstNodes,mstEdges,{done:["A","B"],doneEdges:["A|B"],activeEdges:["A|E","B|E","B|C"]})),
  s("Add E", "Take B–E for 3. The total cost rises to 5.", primRows(["A","B","E"], 5), diagram(mstNodes,mstEdges,{done:["A","B","E"],doneEdges:["A|B","B|E"]})),
  s("Compare the edges leaving A, B and E", "E–D costs 5 and B–C costs 6. A–E has both ends inside the tree.", primRows(["A","B","E"], 5), diagram(mstNodes,mstEdges,{done:["A","B","E"],doneEdges:["A|B","B|E"],activeEdges:["D|E","B|C"]})),
  s("Add D", "Take E–D for 5. D is now in the tree.", primRows(["A","B","E","D"], 10), diagram(mstNodes,mstEdges,{done:["A","B","E","D"],doneEdges:["A|B","B|E","D|E"]})),
  s("Compare the two edges leading to C", "D–C costs 1 and B–C costs 6. D–C is now an option because D is in the tree.", primRows(["A","B","E","D"], 10), diagram(mstNodes,mstEdges,{done:["A","B","E","D"],doneEdges:["A|B","B|E","D|E"],activeEdges:["C|D","B|C"]})),
  s("Add C and finish", "Take D–C for 1. All five vertices are connected. The total cost is 11.", primRows(["A","B","E","D","C"], 11), diagram(mstNodes,mstEdges,{done:["A","B","E","D","C"],doneEdges:["C|D","A|B","B|E","D|E"]})),
], primRows(["A"], 0), diagram(mstNodes,mstEdges,{active:["A"]}));

const bucketNodes = [["3",164,82],["10",305,82]];
const bucketChain = [["3","10"]];
const emptyBuckets = diagram([],[],{emptyLabel:"All seven buckets are empty"});
trace("chain", "Put two keys in the same hash bucket", "Which bucket holds 3 and 10? What do you check to find 10?", "The table has seven buckets numbered 0 to 6. Divide each key by 7 and use the remainder as its bucket number. Add keys at the end of the bucket’s list.", [
  s("Find 3’s bucket", "Dividing 3 by 7 leaves a remainder of 3.", [r("Bucket", 3), r("Checked while looking up 10", [])], emptyBuckets),
  s("Insert 3", "3 becomes the first node of bucket 3.", [r("Bucket", 3), r("Checked while looking up 10", [])], diagram(bucketNodes.slice(0,1),[],{active:["3"]})),
  s("Find 10’s bucket", "Dividing 10 by 7 also leaves a remainder of 3. That bucket already holds the node for 3.", [r("Bucket", 3), r("Checked while looking up 10", [])], diagram(bucketNodes.slice(0,1),[],{active:["3"]})),
  s("Insert 10", "Link 10 after 3 in the same bucket.", [r("Bucket", 3), r("Checked while looking up 10", [])], diagram(bucketNodes,bucketChain,{directed:true,active:["10"]})),
  s("Check the first node for 10", "The first node holds 3. Follow its link to keep looking.", [r("Bucket", 3), r("Checked while looking up 10", [3], [0])], diagram(bucketNodes,bucketChain,{directed:true,active:["3"]})),
  s("Find 10", "The second node holds the key you wanted.", [r("Bucket", 3), r("Checked while looking up 10", [3,10], [1])], diagram(bucketNodes,bucketChain,{directed:true,active:["10"],done:["3"]})),
], [r("Bucket", "Waiting"), r("Checked while looking up 10", [])], emptyBuckets);
const probeRows = (keys, active = [], checked = []) => [
  r("Slot", [0,1,2,3,4]), r("Stored keys", keys, active), r("Slots checked for 9", checked),
];
trace("probe", "Find a key after deleting another key", "After deleting 4, which slots do you have to check to find 9?", "Start with five empty slots. Each key first tries the remainder after dividing by 5. If that slot is taken, try the next one, wrapping around after slot 4.", [
  s("Check 4’s first choice", "4 leaves a remainder of 4. Slot 4 is free.", probeRows(["—","—","—","—","—"], [4])),
  s("Put 4 in slot 4", "4 leaves remainder 4, so it fits in its first choice.", probeRows(["—","—","—","—",4], [4])),
  s("Check 9’s first choice", "9 also leaves a remainder of 4. That slot is occupied.", probeRows(["—","—","—","—",4], [4])),
  s("Wrap to slot 0", "The slot after 4 is 0. This slot is free.", probeRows(["—","—","—","—",4], [0])),
  s("Put 9 in slot 0", "Write 9 in the free slot.", probeRows([9,"—","—","—",4], [0])),
  s("Mark slot 4 deleted", "Remove 4 and leave a × in its slot. The × is a deleted marker, called a tombstone. A search keeps going past it.", probeRows([9,"—","—","—","×"], [4])),
  s("Check slot 4 for 9", "The deleted marker tells you that the search should keep going.", probeRows([9,"—","—","—","×"], [4], [4])),
  s("Find 9 at slot 0", "Wrap around and check slot 0. This holds the key you wanted.", probeRows([9,"—","—","—","×"], [0], [4,0])),
], probeRows(["—","—","—","—","—"]));
const jumpingRows = (visited, active = []) => [r("Slots", range(6), active), r("Tried in order", visited)];
trace("double-hash", "Try slots by jumping two at a time", "Starting at slot 1, which other slots can you ever reach with jumps of 2?", "The table has six slots. If a jump goes beyond slot 5, wrap around to the beginning.", [
  s("Jump from 1 to 3", "Add 2 to the current index.", jumpingRows([1,3], [3])),
  s("Jump from 3 to 5", "Add another 2.", jumpingRows([1,3,5], [5])),
  s("Wrap back to 1", "`5 + 2` is 7. Wrapping past the end takes you back to slot 1. You never reach 0, 2 or 4.", jumpingRows([1,3,5,1], [1])),
], jumpingRows([1], [1]));
const sumRows = (earlier, need = "—", current = [], pair = []) => [
  r("Array", [12,6,3,3,7,8], current, pair), r("Earlier values", earlier), r("Value needed", need),
];
trace("twosum", "Find two values that add to 6", "Which two positions can you use to make 6?", "Read the array left to right. For each value, check if you’ve already seen the number that would bring the sum to 6.", [
  s("Check 12", "You need −6. The list of earlier values is empty.", sumRows([], -6, [0])),
  s("Save 12", "12 will be available when you check the next value.", sumRows([12], "—")),
  s("Check 6", "You need 0. The only saved value so far is 12.", sumRows([12], 0, [1])),
  s("Save 6", "6 joins the values available for the next check.", sumRows([12,6], "—")),
  s("Check the first 3", "You need another 3. The earlier values are 12 and 6.", sumRows([12,6], 3, [2])),
  s("Save the first 3", "Now a 3 is available for the next check.", sumRows([12,6,3], "—")),
  s("Check the second 3", "An earlier 3 is already saved. Use the third and fourth positions to make 6.", sumRows([12,6,3], 3, [], [2,3])),
], sumRows([]));

function priorityHeapRows(items, active = [], done = []) {
  return [
    r("Index", range(items.length + 1), [], [], [0]),
    r("Array", ["—", ...items], active.map(index => index + 1), done.map(index => index + 1)),
  ];
}

function heapSortRows(items, active = [], done = []) {
  return [r("Index", range(items.length)), r("Array", items, active, done)];
}

trace("heap", "Add 2 to a min heap, then remove it", "Where does 2 go after inserting it? After taking it out, what is the new root?", "A min heap keeps each parent smaller than or equal to its children. The tree and array show the same heap. The root is at index 1. Index 0 is empty.", [
  s("Add 2 at the end", "Put 2 at index 5. Its parent is 6 at index 2.", priorityHeapRows([3,6,7,10,2], [4]), heapPicture([3,6,7,10,2],[4])),
  s("Compare 2 with its parent, 6", "2 is smaller, so it needs to move above 6.", priorityHeapRows([3,6,7,10,2], [1,4]), heapPicture([3,6,7,10,2],[1,4])),
  s("Swap 2 with 6", "2 moves up one level.", priorityHeapRows([3,2,7,10,6], [1,4]), heapPicture([3,2,7,10,6],[1,4])),
  s("Compare 2 with its new parent, 3", "2 is smaller than 3 too, so it needs to move up once more.", priorityHeapRows([3,2,7,10,6], [0,1]), heapPicture([3,2,7,10,6],[0,1])),
  s("Swap 2 with 3", "2 reaches the root. Every parent is back in order with its children.", priorityHeapRows([2,3,7,10,6], [0]), heapPicture([2,3,7,10,6],[0])),
  s("Replace the root with the last item", "Take out 2 and move the last value, 6, to the root.", priorityHeapRows([6,3,7,10], [0]), heapPicture([6,3,7,10],[0])),
  s("Compare 6 with the smaller child", "The smaller child is 3. Since 3 is smaller than 6, it needs to move above 6.", priorityHeapRows([6,3,7,10], [0,1]), heapPicture([6,3,7,10],[0,1])),
  s("Swap 6 and 3", "3 is the new root. 6 is smaller than its only child, 10, so the heap order is fixed.", priorityHeapRows([3,6,7,10], [], [0,1,2,3]), heapPicture([3,6,7,10],[],[0,1,2,3])),
], priorityHeapRows([3,6,7,10]), heapPicture([3,6,7,10]));
trace("heapsort", "Move the biggest value into place with heapsort", "Where does 9 go first? Which value takes its place at the root after the heap is fixed?", "The biggest value in a max heap is at the root. Heapsort uses the original array, with its root at index 0. The tree shows the active heap. Green array slots are already in their final places.", [
  s("Swap 9 with 4", "9 goes into the last slot, where it stays. The heap now covers only the first four array slots.", heapSortRows([4,7,5,2,9], [0], [4]), heapPicture([4,7,5,2],[0,1])),
  s("Find the bigger child of 4", "Compare 7 and 5. 7 is the bigger child and is also bigger than the root.", heapSortRows([4,7,5,2,9], [0,1,2], [4]), heapPicture([4,7,5,2],[0,1,2])),
  s("Swap 4 and 7", "7 is the root. 4 is already bigger than its remaining child, 2, so the first four items form a max heap again.", heapSortRows([7,4,5,2,9], [0,1], [4]), heapPicture([7,4,5,2],[0,1])),
  s("Put 7 in its final slot", "Swap 7 with 2. The heap now covers the first three slots, with 2 temporarily at the root.", heapSortRows([2,4,5,7,9], [0], [3,4]), heapPicture([2,4,5],[0])),
  s("Find the bigger child of 2", "Compare 4 and 5. 5 is bigger than both 4 and the root.", heapSortRows([2,4,5,7,9], [0,1,2], [3,4]), heapPicture([2,4,5],[0,1,2])),
  s("Swap 2 and 5", "5 becomes the root and the active heap is back in order.", heapSortRows([5,4,2,7,9], [0,2], [3,4]), heapPicture([5,4,2],[0,2])),
  s("Put 5 in its final slot", "Swap 5 with 2. The heap now covers just the first two slots.", heapSortRows([2,4,5,7,9], [0], [2,3,4]), heapPicture([2,4],[0])),
  s("Compare 2 with its only child", "4 is bigger than 2 and needs to be above it.", heapSortRows([2,4,5,7,9], [0,1], [2,3,4]), heapPicture([2,4],[0,1])),
  s("Swap 2 and 4", "4 is the root of the two-item heap.", heapSortRows([4,2,5,7,9], [0,1], [2,3,4]), heapPicture([4,2],[0,1])),
  s("Put 4 in its final slot", "Swap 4 and 2. The one item left in the heap is already in the first slot, so the whole array is sorted.", heapSortRows([2,4,5,7,9], [], range(5)), heapPicture([2],[],[0])),
], heapSortRows([9,7,5,2,4]), heapPicture([9,7,5,2,4]));

const trieNodes = [["root",240,28,"root"],["c",240,67],["a",240,105],["r",240,145],["t",240,181]];
const trieEdges = [["root","c"],["c","a"],["a","r"],["r","t"]];
trace("trie", "Tell a stored word from a prefix", "The trie stores cart. Does it already store car as a whole word? How would you add car?", "Read letters from the root. Green nodes mark the end of a stored word. Look at the node you reach after reading c, a and r.", [
  s("Check the node for car", "The path to r exists, but r has no word-end mark. Right now car is only the beginning of cart.", [r("Word ends", ["cart"])], diagram(trieNodes,trieEdges,{active:["r"],done:["t"]})),
  s("Insert car too", "The path already exists. Mark r as a word end. Now both words can be found.", [r("Word ends", ["car","cart"],[],[0,1])], diagram(trieNodes,trieEdges,{done:["r","t"]})),
], [r("Word ends", ["cart"])], diagram(trieNodes,trieEdges,{done:["t"]}));
trace("trie-delete", "Delete car while keeping cart", "Which word-end mark should you remove? Which letters still need to stay?", "The trie stores car and cart. The green nodes show where each stored word ends.", [
  s("Clear r’s mark", "Keep r and its parent links because the path to cart still uses them.", [r("Word ends", ["cart"],[],[0])], diagram(trieNodes,trieEdges,{active:["r"],done:["t"]})),
], [r("Word ends", ["car","cart"])], diagram(trieNodes,trieEdges,{done:["r","t"]}));

trace("recursive-append", "Attach the second list using recursion", "When the call at node 7 goes one step farther and reaches NULL, what pointer comes back? Where should 7 store it?", "Join the list 4 → 7 to the list containing 9. Reuse the nodes already shown.", [
  s("Reach node 7", "Node 4 asks the call at 7 to join the lists from there. Node 7 asks the same thing of its next pointer.", [r("Waiting calls", [4,7]), r("Pointer returned", "—")], diagram(list3,listEdges.slice(0,1),{directed:true,active:["7"]})),
  s("The empty list returns 9", "After 7 comes NULL. With nothing left in the first list, return the head of the second list, node 9.", [r("Waiting calls", [4,7]), r("Pointer returned", 9, [0])], diagram(list3,listEdges.slice(0,1),{directed:true,active:["9"]})),
  s("Link 7 to 9", "Use the pointer you just got back. Set 7’s next to 9.", [r("Waiting calls", [4,7]), r("Pointer returned", 9)], diagram(list3,listEdges,{directed:true,activeEdges:["7|9"]})),
  s("Return 7", "Node 7 gives its own address back to the call at 4.", [r("Waiting calls", [4]), r("Pointer returned", 7, [0])], diagram(list3,listEdges,{directed:true,active:["7"]})),
  s("Return the head", "Node 4 points to 7, as before, and returns itself. Starting at 4 now reaches all three nodes.", [r("Waiting calls", []), r("Pointer returned", 4, [], [0])], diagram(list3,listEdges,{directed:true,done:["4","7","9"]})),
], [r("Waiting calls", []), r("Pointer returned", "—")]);

function linkedListPicture(lists) {
  const nodes = [];
  const edges = [];
  const labels = [];
  const active = [];
  const done = [];
  lists.forEach(([name, items, highlight = [], finished = []], row) => {
    const y = 43 + row * 61;
    labels.push([items.length ? name : name + " · empty", 12, y]);
    items.forEach((value, index) => {
      const id = row + "-" + index;
      nodes.push([id, 130 + index * 49, y, String(value)]);
      if (index) edges.push([row + "-" + (index - 1), id]);
      if (highlight.includes(index)) active.push(id);
      if (finished.includes(index)) done.push(id);
    });
  });
  return diagram(nodes, edges, {directed: true, active, done, labels});
}

function mergeListsPicture(firstUsed, secondUsed, output) {
  return linkedListPicture([
    ["First list", [1,4], [firstUsed], range(firstUsed)],
    ["Second list", [2,4,7], [secondUsed], range(secondUsed)],
    ["New list", output],
  ]);
}
trace("merge-list", "Merge two sorted linked lists", "After you copy 1 into the new list, which pointer moves, and what do you compare next?", "Orange shows the nodes the two input pointers currently point to. Compare those two values. Copy the smaller one into a new node, then move only the pointer it came from.", [
  s("Compare 1 and 2", "1 is smaller, so it is the next value to copy.", [], mergeListsPicture(0, 0, [])),
  s("Copy 1", "The new list now holds 1. Both input pointers are still where they were.", [], mergeListsPicture(0, 0, [1])),
  s("Move the first pointer", "Move it from 1 to 4. The second pointer stays at 2.", [], mergeListsPicture(1, 0, [1])),
  s("Compare 4 and 2", "2 is smaller, so take the next value from the second list.", [], mergeListsPicture(1, 0, [1])),
  s("Copy 2", "Attach a new node with 2 to the end of the output.", [], mergeListsPicture(1, 0, [1, 2])),
  s("Move the second pointer", "It goes from 2 to 4. The first pointer stays at its own 4.", [], mergeListsPicture(1, 1, [1, 2])),
  s("Compare the two 4s", "It is a tie. Take the one in the first list for this trace.", [], mergeListsPicture(1, 1, [1, 2])),
  s("Copy the first 4", "The new list now ends in 4. The second list’s 4 still needs to be copied.", [], mergeListsPicture(1, 1, [1, 2, 4])),
  s("Move the first pointer", "It reaches NULL. Only the second list has values left.", [], mergeListsPicture(2, 1, [1, 2, 4])),
  s("Copy the remaining 4", "The output now includes both 4s.", [], mergeListsPicture(2, 1, [1, 2, 4, 4])),
  s("Move the second pointer to 7", "7 is the last value left to copy.", [], mergeListsPicture(2, 2, [1, 2, 4, 4])),
  s("Copy 7", "The output now includes every input value.", [], mergeListsPicture(2, 2, [1, 2, 4, 4, 7])),
  s("Move the second pointer to NULL", "Both input pointers have reached the end. Return the new list.", [], mergeListsPicture(2, 3, [1, 2, 4, 4, 7])),
], [], mergeListsPicture(0, 0, []));

const rangeInput = [50,25,4,5,50,25,50];
const rangePicture = (current = [], best = [], output = []) => linkedListPicture([["Original list", rangeInput, current, best], ["New list", output]]);
trace("shortest", "Find and copy the shortest stretch of a list", "What is the shortest stretch that starts with 25 and ends with 50? Count both ends.", "Walk from left to right. A valid stretch needs a 25 before its final 50. Save the shortest one you’ve found so far.", [
  s("The first 50 is too early", "You haven’t seen a 25 yet. Move on to the node holding 25.", [r("Best length", "—")], rangePicture([0,1])),
  s("Check the first valid stretch", "The first 25 through the next 50 spans four nodes.", [r("Best length", "—")], rangePicture([1,2,3,4])),
  s("Save a stretch of four nodes", "The first valid stretch starts at the first 25 and runs through 4 and 5 to the next 50.", [r("Best length", 4)], rangePicture([], [1,2,3,4])),
  s("Check a stretch of two nodes", "The last 25 is right before the last 50. This spans two nodes, which beats the saved length of four.", [r("Best length", 4)], rangePicture([5,6], [1,2,3,4])),
  s("Save the shorter stretch", "Replace the old best with the final two nodes.", [r("Best length", 2, [0])], rangePicture([], [5,6])),
  s("Copy the two nodes", "Make a new list with 25 and 50. Keep the original list as it was.", [r("Best length", 2)], rangePicture([], [5,6], [25,50])),
], [r("Best length", "—")], rangePicture());

const countTreeNodes = [["5",240,37],["3",151,113],["7",331,113]];
const countTreeEdges = [["5","3"],["5","7"]];
const treeCounts = (returns, active = []) => [r("Call on", [3,7,5]), r("Returns", returns, active)];
trace("tree-count", "Count the nodes in a tree", "What does the call on each leaf return? What does the root return after it gets both answers?", "Start at the root, 5. A call counts its own node plus all the nodes below it. A missing child counts as 0.", [
  s("Count from 3", "Node 3 has no children. Its count is 1 for itself.", treeCounts([1,"—","—"], [0]), diagram(countTreeNodes,countTreeEdges,{active:["3"]})),
  s("Count from 7", "Node 7 also has no children. It returns 1 too.", treeCounts([1,1,"—"], [1]), diagram(countTreeNodes,countTreeEdges,{active:["7"],done:["3"]})),
  s("Add both counts at 5", "Add the two child counts and 1 for the root. That gives `1 + 1 + 1 = 3`.", treeCounts([1,1,3], [2]), diagram(countTreeNodes,countTreeEdges,{active:["5"],done:["3","7"]})),
], treeCounts(["—","—","—"]), diagram(countTreeNodes,countTreeEdges,{active:["5"]}));

const balanceNodes = [["8",240,25],["4",167,70],["12",313,70],["2",114,115],["14",365,115],["1",61,160]];
const balanceEdges = [["8","4"],["8","12"],["4","2"],["2","1"],["12","14"]];
const balanceRows = (node = "—", left = "—", right = "—", gap = "—") => [
  r("Checking", node), r("Left height", left), r("Right height", right), r("Height gap", gap, gap > 1 ? [0] : []),
];
trace("height-balance", "Check whether a tree is height-balanced", "Is this tree height-balanced? Which node, if any, has child heights that differ by more than 1?", "Work from the leaves up. A leaf has height 0 and a missing child has height −1. Check the difference at every node.", [
  s("Start at the leaves", "Nodes 1 and 14 each have two missing children, so the gap is 0. Each leaf itself has height 0.", balanceRows("1 and 14", "−1", "−1", 0), diagram(balanceNodes,balanceEdges,{active:["1","14"]})),
  s("Check node 2", "Its left child is a leaf, height 0. The right side is empty, height −1. The gap is 1, so node 2 passes. Its own subtree height is 1.", balanceRows(2,0,"−1",1), diagram(balanceNodes,balanceEdges,{active:["2"],done:["1","14"]})),
  s("Check node 4", "The subtree starting at 2 has height 1. The right side has height −1. The gap is 2, so node 4 is unbalanced. Its own subtree height is 2.", balanceRows(4,1,"−1",2), diagram(balanceNodes,balanceEdges,{active:["4"],done:["1","2","14"]})),
  s("Check node 12", "The left side is empty and the right child is a leaf. The gap is 1, so node 12 passes. Its own subtree height is 1.", balanceRows(12,"−1",0,1), diagram(balanceNodes,balanceEdges,{active:["12"],done:["1","2","14"]})),
  s("Check the root", "Node 8 passes because its two subtrees have heights 2 and 1. The whole tree is unbalanced because node 4 failed.", balanceRows(8,2,1,1), diagram(balanceNodes,balanceEdges,{active:["8","4"],done:["1","2","12","14"]})),
], balanceRows(), diagram(balanceNodes,balanceEdges));

const leafNodes = treeNodes.slice(0,5);
const leafEdges = treeEdges.slice(0,4);
const leafRows = (counted, total) => [r("Leaves counted", counted), r("Total so far", total)];
trace("leaf-depth", "Count leaves at least two edges down", "Which leaves are at depth 2 or greater, and how many are there?", "The root has depth 0. Add 1 each time you go down an edge. Only count nodes with no children.", [
  s("Start at depth 0", "8 has children, so it is not a leaf. Move down one edge to depth 1.", leafRows([],0), diagram(leafNodes,leafEdges,{active:["8"]})),
  s("Look at depth 1", "11 is a leaf, but it is only one edge below 8. Skip it. Node 3 has children, so keep going there.", leafRows([],0), diagram(leafNodes,leafEdges,{active:["3"],dim:["11"]})),
  s("Count 1 and 6", "Both are leaves at depth 2. Either one adds 1 to the count.", leafRows([1,6],2), diagram(leafNodes,leafEdges,{done:["1","6"],dim:["11"]})),
  s("Pass the count back to 8", "The branch at 3 returns 2. The branch at 11 returns 0. The whole tree returns `2 + 0 = 2`.", leafRows([1,6],2), diagram(leafNodes,leafEdges,{active:["8"],done:["1","6"],dim:["11"]})),
], leafRows([],0), diagram(leafNodes,leafEdges));
const gapTreeNodes = [["0",240,30],["-10",138,90],["10",342,90],["-20",79,150],["-1",191,150],["2",289,150],["19",398,150]];
const gapTreeEdges = [["0","-10"],["0","10"],["-10","-20"],["-10","-1"],["10","2"],["10","19"]];
const gapRows = (best, focus = []) => [r("Keys at depth 2", [-20,-1,2,19], focus), r("Best gap", best)];
trace("mindiff", "Find the closest pair of keys on one tree level", "At depth 2, which two keys have the smallest difference?", "Start counting depth at 0 for the root. Read the keys two edges below it from left to right. The keys are in order, so compare neighbours on that level.", [
  s("Check −20 and −1", "Subtract −20 from −1. The gap is 19.", gapRows("—",[0,1]), diagram(gapTreeNodes,gapTreeEdges,{active:["-20","-1"]})),
  s("Save the first gap", "19 is the best gap so far.", gapRows(19,[0,1]), diagram(gapTreeNodes,gapTreeEdges,{done:["-20","-1"]})),
  s("Check −1 and 2", "Keep the last key from the left branch as you move to the right branch. The gap from −1 to 2 is 3.", gapRows(19,[1,2]), diagram(gapTreeNodes,gapTreeEdges,{active:["-1","2"]})),
  s("Save the smaller gap", "3 beats 19, so update the best gap.", gapRows(3,[1,2]), diagram(gapTreeNodes,gapTreeEdges,{done:["-1","2"]})),
  s("Check 2 and 19", "The gap is 17. The smallest gap is still 3, between −1 and 2.", gapRows(3,[2,3]), diagram(gapTreeNodes,gapTreeEdges,{active:["2","19"],done:["-1","2"]})),
], gapRows("—"), diagram(gapTreeNodes,gapTreeEdges));

const degreeRows = (outgoing, incoming, gaps = ["—","—","—"], outChange = [], inChange = []) => [
  r("Vertex", [0,1,2]), r("Arrows out", outgoing, outChange), r("Arrows in", incoming, inChange), r("Gap", gaps),
];
trace("degrees", "Count arrows into and out of each vertex", "For which vertex are the incoming and outgoing counts most different? What is the difference?", "Start with both counts at zero. Each arrow adds one to the outgoing count at its start and one to the incoming count at its end.", [
  s("Count the arrow from 0 to 2", "Add one arrow out for 0 and one arrow in for 2.", degreeRows([1,0,0], [0,0,1], ["—","—","—"], [0], [2]), diagram(arrows,arrowEdges,{directed:true,activeEdges:["0|2"]})),
  s("Count the arrow from 1 to 2", "Add one arrow out for 1 and a second arrow in for 2.", degreeRows([1,1,0], [0,0,2], ["—","—","—"], [1], [2]), diagram(arrows,arrowEdges,{directed:true,activeEdges:["1|2"]})),
  s("Compare the counts", "Subtract the smaller count from the bigger one at each vertex. Vertex 2 has two arrows in and zero out, giving the biggest gap of 2.", degreeRows([1,1,0], [0,0,2], [1,1,2]), diagram(arrows,arrowEdges,{directed:true,active:["2"]})),
], degreeRows([0,0,0], [0,0,0]), diagram(arrows,arrowEdges,{directed:true}));

const tripNodes = [["0",65,83],["1",179,83],["2",278,83],["3",403,83],["4",69,167]];
const tripEdges = [["0","1","F"],["1","2","F"],["2","3","F"],["0","4","S"]];
const tripRows = (marked, output = [], count = "—") => [r("Cities marked", marked), r("Answer array", output), r("Count returned", count)];
trace("daytrip", "Find the cities you can visit in a day", "Which cities qualify from city 0, and how many are there? Leave 0 out.", "You may use one standard road or one or two fast roads. The diagram uses F for fast and S for standard.", [
  s("Check one road from 0", "A fast road gets you to 1. A standard road gets you to 4.", tripRows([]), diagram(tripNodes,tripEdges,{activeEdges:["0|1","0|4"]})),
  s("Mark 1 and 4", "Both cities qualify on a single road.", tripRows([1,4]), diagram(tripNodes,tripEdges,{done:["1","4"]})),
  s("Check the route with two fast roads", "Go 0 → 1 → 2. City 2 also qualifies.", tripRows([1,4]), diagram(tripNodes,tripEdges,{activeEdges:["0|1","1|2"],done:["1","4"]})),
  s("Mark 2", "Add city 2 to the set of destinations.", tripRows([1,2,4]), diagram(tripNodes,tripEdges,{done:["1","2","4"]})),
  s("Write the answer", "Getting to 3 takes three fast roads. Write the marked cities 1, 2 and 4 once each and return 3.", tripRows([1,2,4],[1,2,4],3), diagram(tripNodes,tripEdges,{done:["1","2","4"],dim:["3"]})),
], tripRows([]), diagram(tripNodes,tripEdges,{active:["0"]}));
