#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // One vertex points to two others
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 0, 2);
        resultInt(maxDegreeDiff(g));
        GraphFree(g);
        break;
    }
    case 2: { // Largest gap is incoming
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 0, 3);
        GraphInsertEdge(g, 1, 3);
        GraphInsertEdge(g, 2, 3);
        GraphInsertEdge(g, 3, 0);
        resultInt(maxDegreeDiff(g));
        GraphFree(g);
        break;
    }
    case 3: { // Directed cycle balances
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 0);
        resultInt(maxDegreeDiff(g));
        GraphFree(g);
        break;
    }
    case 4: { // Empty edge set
        Graph g = GraphNew(4);

        resultInt(maxDegreeDiff(g));
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
