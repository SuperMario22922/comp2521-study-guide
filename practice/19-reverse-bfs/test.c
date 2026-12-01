#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Look in the right direction
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 1, 0);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 3, 1);
        int out[4];
        for (int v = 0; v < 4; v++) {
            out[v] = -99;
        }
        distancesToTarget(g, 0, 1, out);
        resultArray(out, 4, 4);
        GraphFree(g);
        break;
    }
    case 2: { // Include a vertex at the limit
        Graph g = GraphNew(4);
        GraphInsertEdge(g, 1, 0);
        GraphInsertEdge(g, 0, 2);
        GraphInsertEdge(g, 3, 1);
        int out[4];
        for (int v = 0; v < 4; v++) {
            out[v] = -99;
        }
        distancesToTarget(g, 0, 2, out);
        resultArray(out, 4, 4);
        GraphFree(g);
        break;
    }
    case 3: { // Limit zero
        Graph g = GraphNew(3);
        GraphInsertEdge(g, 1, 0);
        GraphInsertEdge(g, 2, 1);
        int out[3];
        for (int v = 0; v < 3; v++) {
            out[v] = -99;
        }
        distancesToTarget(g, 0, 0, out);
        resultArray(out, 3, 3);
        GraphFree(g);
        break;
    }
    case 4: { // A cycle and two incoming routes
        Graph g = GraphNew(5);
        GraphInsertEdge(g, 1, 0);
        GraphInsertEdge(g, 2, 0);
        GraphInsertEdge(g, 3, 1);
        GraphInsertEdge(g, 3, 2);
        GraphInsertEdge(g, 0, 3);
        GraphInsertEdge(g, 4, 3);
        int out[5];
        for (int v = 0; v < 5; v++) {
            out[v] = -99;
        }
        distancesToTarget(g, 0, 3, out);
        resultArray(out, 5, 5);
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
