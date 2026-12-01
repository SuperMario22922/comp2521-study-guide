#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Improve an earlier route
        Graph g = GraphNew(4);
        GraphInsertEdge(g, (struct edge){0, 1, 7});
        GraphInsertEdge(g, (struct edge){0, 2, 2});
        GraphInsertEdge(g, (struct edge){2, 1, 3});
        double distance[4];
        int predecessor[4];
        for (int v = 0; v < 4; v++) {
            distance[v] = -99;
            predecessor[v] = -99;
        }
        dijkstra(g, 0, distance, predecessor);
        fputs("@@RESULT@@distance [", stdout);
        for (int v = 0; v < 4; v++) {
            printf("%s%g", v == 0 ? "" : ", ", distance[v]);
        }
        fputs("]; predecessor ", stdout);
        printIntArray(predecessor, 4);
        putchar('\n');
        GraphFree(g);
        break;
    }
    case 2: { // Source is not zero
        Graph g = GraphNew(4);
        GraphInsertEdge(g, (struct edge){0, 1, 1});
        GraphInsertEdge(g, (struct edge){1, 2, 2});
        GraphInsertEdge(g, (struct edge){0, 2, 8});
        GraphInsertEdge(g, (struct edge){2, 3, 4});
        double distance[4];
        int predecessor[4];
        for (int v = 0; v < 4; v++) {
            distance[v] = -99;
            predecessor[v] = -99;
        }
        dijkstra(g, 2, distance, predecessor);
        fputs("@@RESULT@@distance [", stdout);
        for (int v = 0; v < 4; v++) {
            printf("%s%g", v == 0 ? "" : ", ", distance[v]);
        }
        fputs("]; predecessor ", stdout);
        printIntArray(predecessor, 4);
        putchar('\n');
        GraphFree(g);
        break;
    }
    case 3: { // Use fractional edge weights
        Graph g = GraphNew(4);
        GraphInsertEdge(g, (struct edge){0, 1, 1.5});
        GraphInsertEdge(g, (struct edge){1, 2, 1.25});
        GraphInsertEdge(g, (struct edge){0, 2, 3.5});
        GraphInsertEdge(g, (struct edge){2, 3, 0.5});
        double distance[4];
        int predecessor[4];
        for (int v = 0; v < 4; v++) {
            distance[v] = -99;
            predecessor[v] = -99;
        }
        dijkstra(g, 0, distance, predecessor);
        fputs("@@RESULT@@distance [", stdout);
        for (int v = 0; v < 4; v++) {
            printf("%s%g", v == 0 ? "" : ", ", distance[v]);
        }
        fputs("]; predecessor ", stdout);
        printIntArray(predecessor, 4);
        putchar('\n');
        GraphFree(g);
        break;
    }
    case 4: { // Single vertex
        Graph g = GraphNew(1);

        double distance[1];
        int predecessor[1];
        for (int v = 0; v < 1; v++) {
            distance[v] = -99;
            predecessor[v] = -99;
        }
        dijkstra(g, 0, distance, predecessor);
        fputs("@@RESULT@@distance [", stdout);
        for (int v = 0; v < 1; v++) {
            printf("%s%g", v == 0 ? "" : ", ", distance[v]);
        }
        fputs("]; predecessor ", stdout);
        printIntArray(predecessor, 1);
        putchar('\n');
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
