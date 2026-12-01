#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // An edge leads into a cycle
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 1);
        GraphInsertEdge(g, 2, 3);
        int out[4];
        for (int v = 0; v < 4; v++) {
            out[v] = -99;
        }
        nodesNotInCycle(g, out);
        resultArray(out, 4, 4);
        GraphFree(g);
        break;
    }
    case 2: { // All vertices on the same cycle
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 0);
        int out[3];
        for (int v = 0; v < 3; v++) {
            out[v] = -99;
        }
        nodesNotInCycle(g, out);
        resultArray(out, 3, 3);
        GraphFree(g);
        break;
    }
    case 3: { // A self-loop in a separate part
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 2, 2);
        int out[4];
        for (int v = 0; v < 4; v++) {
            out[v] = -99;
        }
        nodesNotInCycle(g, out);
        resultArray(out, 4, 4);
        GraphFree(g);
        break;
    }
    case 4: { // No cycles
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 1, 2);
        int out[3];
        for (int v = 0; v < 3; v++) {
            out[v] = -99;
        }
        nodesNotInCycle(g, out);
        resultArray(out, 3, 3);
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
