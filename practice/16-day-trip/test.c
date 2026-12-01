#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Use both road types
        Graph g = GraphNew(5);
        GraphAddEdge(g, (Edge){0, 1}, STD_ROAD);
        GraphAddEdge(g, (Edge){0, 2}, FAST_ROAD);
        GraphAddEdge(g, (Edge){2, 3}, FAST_ROAD);
        Vertex out[5] = {0};
        resultArray(out, dayTrip(g, 0, out), 5);
        GraphFree(g);
        break;
    }
    case 2: { // Mixing road types is disallowed
        Graph g = GraphNew(4);
        GraphAddEdge(g, (Edge){0, 1}, STD_ROAD);
        GraphAddEdge(g, (Edge){1, 2}, FAST_ROAD);
        GraphAddEdge(g, (Edge){2, 3}, FAST_ROAD);
        Vertex out[4] = {0};
        resultArray(out, dayTrip(g, 0, out), 4);
        GraphFree(g);
        break;
    }
    case 3: { // Same place by several routes
        Graph g = GraphNew(4);
        GraphAddEdge(g, (Edge){0, 1}, FAST_ROAD);
        GraphAddEdge(g, (Edge){0, 2}, FAST_ROAD);
        GraphAddEdge(g, (Edge){1, 2}, FAST_ROAD);
        GraphAddEdge(g, (Edge){2, 3}, STD_ROAD);
        Vertex out[4] = {0};
        resultArray(out, dayTrip(g, 0, out), 4);
        GraphFree(g);
        break;
    }
    case 4: { // Isolated start
        Graph g = GraphNew(3);
        GraphAddEdge(g, (Edge){0, 1}, FAST_ROAD);
        Vertex out[3] = {0};
        resultArray(out, dayTrip(g, 2, out), 3);
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
