# COMP2521 C practice

Open [Try it yourself](../index.html#p-drills) to choose a drill. Its task, files, and sample test appear in the corresponding lesson.

Each numbered folder has an `exercise.c` to edit, an `exercise.h` with the function signature, a test driver, and a local autotest command. The starter compiles with a placeholder answer so you can open the exercise and run it straight away. The worked examples are in the linked guide lessons.

Additional drill: [Filter a linked list by range](30-filter-list-range/README.md).

## Start a drill

Open your chosen folder in an editor. Write the function in `exercise.c` and leave its name and parameters as supplied. In Terminal, change into that folder and run:

```sh
./autotest
```

Run `make test` if you prefer. Both rebuild your saved code before testing. On a fail, autotest shows the input and the expected and actual results. Each case has its own three-second time limit, so a stuck function in one case does not hold up the rest.

```sh
./autotest --list                 # List this exercise's cases
./autotest --case 1 --verbose     # Run one case and show its input and output
./autotest --sanitize             # Check for memory errors and undefined behaviour
./autotest --compile-only         # Check that your function compiles
```

From this `practice` directory you can list the drills or select one by name.

```sh
./autotest --list
./autotest bfs-distances --case 1 --verbose
```

## Supplied code

The shared [support files](support/) stay with the practice folder. The Makefiles set their header paths automatically. Open the support header when you need to check a type or operation.

- The list exercises that need fresh nodes already have `ListNew()` and `newNode(value)`.
- Graph BFS has the Lab 07-style queue that stores integer vertex IDs. The tree level-order exercise has the Lab 04-style queue that stores node pointers.
- Adjacency lists, directed matrices, the two road matrices, and weighted graphs have separate `Graph.h` files. Follow the one selected by your exercise.
- Prim and Kruskal have the Lab 08 priority queue of edges. The hash table drills have the Lab 09-style hash table.

You need Python 3, `make`, and `clang`. The runner also passes through standard Make compiler overrides such as `CC`.
