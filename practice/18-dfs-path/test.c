#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Target after two edges
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        resultBool(hasPath(g, 0, 2));
        GraphFree(g);
        break;
    }
    case 2: { // Try the second branch
        Graph g = GraphNew(5);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 2, 3);
        GraphInsertEdge(g, 1, 4);
        resultBool(hasPath(g, 0, 4));
        GraphFree(g);
        break;
    }
    case 3: { // Cycle with unreachable target
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 0);
        resultBool(hasPath(g, 0, 3));
        GraphFree(g);
        break;
    }
    case 4: { // Wrong direction
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        resultBool(hasPath(g, 2, 0));
        GraphFree(g);
        break;
    }
    case 5: { // Same vertex
        Graph g = GraphNew(1);

        resultBool(hasPath(g, 0, 0));
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
