#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // An edge leads back to the start
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 0);
        resultBool(hasDirectedCycle(g));
        GraphFree(g);
        break;
    }
    case 2: { // Two routes to one vertex
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 1, 2);
        resultBool(hasDirectedCycle(g));
        GraphFree(g);
        break;
    }
    case 3: { // Cycle is in another component
        Graph g = GraphNew(5);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 2, 3);
        GraphInsertEdge(g, 3, 4);
        GraphInsertEdge(g, 4, 2);
        resultBool(hasDirectedCycle(g));
        GraphFree(g);
        break;
    }
    case 4: { // A self-loop
        Graph g = GraphNew(2);
        GraphInsertEdge(g, 1, 1);
        resultBool(hasDirectedCycle(g));
        GraphFree(g);
        break;
    }
    case 5: { // No edges
        Graph g = GraphNew(4);

        resultBool(hasDirectedCycle(g));
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
