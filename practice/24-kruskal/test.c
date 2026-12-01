#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

void resultMst(Graph source, Graph result) {
    if (result == NULL) {
        resultText("NULL");
        return;
    }
    if (result == source) {
        resultText("returned the input graph");
        return;
    }
    int nV = GraphNumVertices(source);
    if (GraphNumVertices(result) != nV) {
        resultText("wrong number of vertices");
        return;
    }

    int edges = 0;
    double weight = 0;
    for (int from = 0; from < nV; from++) {
        for (int to = from + 1; to < nV; to++) {
            double w = GraphIsAdjacent(result, from, to);
            if (w > 0) {
                if (w != GraphIsAdjacent(source, from, to)) {
                    resultText("result has an edge or weight missing from the input");
                    return;
                }
                edges++;
                weight += w;
            }
        }
    }

    bool seen[8] = {false};
    int queue[8];
    int first = 0;
    int end = 1;
    seen[0] = true;
    queue[0] = 0;
    while (first < end) {
        int curr = queue[first++];
        for (int next = 0; next < nV; next++) {
            if (!seen[next] && GraphIsAdjacent(result, curr, next) > 0) {
                seen[next] = true;
                queue[end++] = next;
            }
        }
    }

    printf("@@RESULT@@edges %d; weight %g; connected %s\n",
           edges, weight, end == nV ? "yes" : "no");
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Use two cheapest edges
        Graph g = GraphNew(3);
        GraphInsertEdge(g, (struct edge){0, 1, 7});
        GraphInsertEdge(g, (struct edge){0, 2, 2});
        GraphInsertEdge(g, (struct edge){1, 2, 3});
        Graph result = kruskalMst(g);
        resultMst(g, result);
        if (result != NULL && result != g) {
            GraphFree(result);
        }
        GraphFree(g);
        break;
    }
    case 2: { // Skip an edge that would close a cycle
        Graph g = GraphNew(4);
        GraphInsertEdge(g, (struct edge){0, 1, 1});
        GraphInsertEdge(g, (struct edge){1, 2, 2});
        GraphInsertEdge(g, (struct edge){0, 2, 3});
        GraphInsertEdge(g, (struct edge){2, 3, 10});
        Graph result = kruskalMst(g);
        resultMst(g, result);
        if (result != NULL && result != g) {
            GraphFree(result);
        }
        GraphFree(g);
        break;
    }
    case 3: { // Ties allow several valid MSTs
        Graph g = GraphNew(4);
        GraphInsertEdge(g, (struct edge){0, 1, 2});
        GraphInsertEdge(g, (struct edge){0, 2, 2});
        GraphInsertEdge(g, (struct edge){1, 3, 2});
        GraphInsertEdge(g, (struct edge){2, 3, 2});
        Graph result = kruskalMst(g);
        resultMst(g, result);
        if (result != NULL && result != g) {
            GraphFree(result);
        }
        GraphFree(g);
        break;
    }
    case 4: { // Disconnected graph
        Graph g = GraphNew(4);
        GraphInsertEdge(g, (struct edge){0, 1, 1});
        GraphInsertEdge(g, (struct edge){2, 3, 2});
        Graph result = kruskalMst(g);
        resultMst(g, result);
        if (result != NULL && result != g) {
            GraphFree(result);
        }
        GraphFree(g);
        break;
    }
    case 5: { // A single vertex needs zero edges
        Graph g = GraphNew(1);

        Graph result = kruskalMst(g);
        resultMst(g, result);
        if (result != NULL && result != g) {
            GraphFree(result);
        }
        GraphFree(g);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
