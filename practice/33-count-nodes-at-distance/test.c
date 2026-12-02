#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

static void checkGraph(int nV, int edges[][2], int nE, int src, int k) {
    Graph graph = GraphNew(nV);
    for (int i = 0; i < nE; i++) {
        GraphInsertEdge(graph, edges[i][0], edges[i][1]);
    }
    resultInt(countNodesAtDistance(graph, src, k));
    GraphFree(graph);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Two vertices at distance two
        checkGraph(5, (int[][2]){{0, 1}, {0, 2}, {1, 3}, {2, 4}}, 4, 0, 2);
        break;
    }
    case 2: { // Distance zero is the source
        checkGraph(4, (int[][2]){{0, 1}}, 1, 2, 0);
        break;
    }
    case 3: { // A shortcut changes the distance
        checkGraph(5, (int[][2]){{0, 1}, {1, 2}, {0, 2}, {2, 3}}, 4, 0, 2);
        break;
    }
    case 4: { // Only outgoing edges count
        checkGraph(4, (int[][2]){{1, 0}, {0, 2}, {2, 0}}, 3, 0, 1);
        break;
    }
    case 5: { // Two routes reach the same vertex
        checkGraph(4, (int[][2]){{0, 1}, {0, 2}, {1, 3}, {2, 3}}, 4, 0, 2);
        break;
    }
    case 6: { // No vertex at that distance
        checkGraph(3, (int[][2]){{0, 1}}, 1, 0, 3);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
