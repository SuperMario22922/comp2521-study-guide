const HEAPSORT_REFERENCE = [
  "Heapsort", "Use a heap to get the biggest remaining item quickly.", "Build a max heap with its root at index 0. Move the biggest item to the right end, shrink the heap, then fix it down from the root.", "`O(n)` to build bottom-up. `O(n log n)` average and worst for the full sort.", "t-heaps/heap-sort",
  ["Unstable", "Non-adaptive", "Yes. `O(1)` extra space with iterative fix-down."],
  ["`O(n)` when all keys are equal", "`O(n log n)`", ["Unstable", "Non-adaptive", "Yes"]],
  "Right",
];

const SORTING_REFERENCE = [
  ["Selection sort", "Put the next smallest item in place.", "Find the smallest item in the unsorted part and swap it into the first free slot on the left.", "`O(n²)` in every case.", "t-sorts/selection-sort",
    ["Unstable", "Non-adaptive", "Yes. `O(1)` extra space."],
    ["`O(n²)`", "`O(n²)`", ["Unstable", "Non-adaptive", "Yes"]], "Left"],
  ["Bubble-up sort", "Move the biggest item to the end of the unsorted part.", "Go left to right. Swap neighbours if the bigger one is on the left.", "`O(n)` best with early exit. `O(n²)` average and worst.", "t-sorts/bubble-sort",
    ["Stable", "Adaptive with early exit", "Yes. `O(1)` extra space."],
    ["`O(n)`", "`O(n²)`", ["Stable", "Adaptive", "Yes"]], "Right"],
  ["Insertion sort", "Grow the sorted part on the left one item at a time.", "Pick up the next item, shift bigger items right, then put it in the gap.", "`O(n)` best. `O(n²)` average and worst.", "t-sorts/insertion-sort",
    ["Stable", "Adaptive", "Yes. `O(1)` extra space."],
    ["`O(n)`", "`O(n²)`", ["Stable", "Adaptive", "Yes"]], "Left"],
  ["Merge sort", "Sort small pieces, then join them into bigger sorted pieces.", "While joining two pieces, take the smaller of their next items. Take the left one on a tie. Bottom-up starts with pieces of size 1, then joins into sizes 2, 4, 8, and so on.", "`O(n log n)` in every case for standard versions.", "t-sorts/merge-sort-both-ways",
    ["Stable", "Non-adaptive", "No for the standard array version. The merge buffer uses `O(n)` extra space."],
    ["`O(n log n)`", "`O(n log n)`", ["Stable", "Non-adaptive", "No"]]],
  ["Quick sort", "Put one chosen item, the pivot, where it belongs.", "Move smaller items to one side of the pivot and bigger ones to the other. Sort each side the same way.", "`O(n log n)` best and average. `O(n²)` worst.", "t-sorts/quick-sort-and-the-pivot",
    ["Unstable", "Non-adaptive", "Yes. Partitioning uses `O(1)` extra space. Recursion uses `O(log n)` stack space on average and `O(n)` in the worst case."],
    ["`O(n log n)`", "`O(n²)`", ["Unstable", "Non-adaptive", "Yes"]]],
  HEAPSORT_REFERENCE,
  ["LSD radix", "Sort digit by digit, starting on the right.", "Put items in buckets by their current digit. Keep items in arrival order inside each bucket, then collect the buckets in order.", "`O(d(n + R))` for d digits and R buckets per pass.", "t-sorts/radix-counting-bucket-and-shell-sort",
    ["Stable when each digit pass is stable", "Non-adaptive for fixed-width keys", "No for the bucket version. `O(n + R)` extra space."],
    ["`O(d(n + R))`", "`O(d(n + R))` for d digits and R buckets per pass", ["Stable", "Non-adaptive", "No"]]],
];

