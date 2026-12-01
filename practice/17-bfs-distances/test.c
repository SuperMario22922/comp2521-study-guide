#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Two branches and an isolated vertex
        Graph g = GraphNew(5);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 1, 3);
        int out[5];
        for (int v = 0; v < 5; v++) {
            out[v] = -99;
        }
        bfsDistances(g, 0, out);
        resultArray(out, 5, 5);
        GraphFree(g);
        break;
    }
    case 2: { // Two parents discover the same vertex
        Graph g = GraphNew(5);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 1, 3);
        GraphInsertEdge(g, 2, 3);
        GraphInsertEdge(g, 3, 4);
        int out[5];
        for (int v = 0; v < 5; v++) {
            out[v] = -99;
        }
        bfsDistances(g, 0, out);
        resultArray(out, 5, 5);
        GraphFree(g);
        break;
    }
    case 3: { // Long route and shortcut
        Graph g = GraphNew(5);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 3);
        GraphInsertEdge(g, 0, 3);
        GraphInsertEdge(g, 3, 4);
        int out[5];
        for (int v = 0; v < 5; v++) {
            out[v] = -99;
        }
        bfsDistances(g, 0, out);
        resultArray(out, 5, 5);
        GraphFree(g);
        break;
    }
    case 4: { // Follow outgoing arrows only
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 0, 1);
        GraphInsertEdge(g, 1, 2);
        GraphInsertEdge(g, 2, 0);
        GraphInsertEdge(g, 3, 1);
        int out[4];
        for (int v = 0; v < 4; v++) {
            out[v] = -99;
        }
        bfsDistances(g, 1, out);
        resultArray(out, 4, 4);
        GraphFree(g);
        break;
    }
    case 5: { // Start has no outgoing edges
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 1, 0);
        int out[3];
        for (int v = 0; v < 3; v++) {
            out[v] = -99;
        }
        bfsDistances(g, 0, out);
        resultArray(out, 3, 3);
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
