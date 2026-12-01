#include "Graph.h"

#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

Graph GraphNew(int nV) {
    assert(nV > 0);

    Graph g = malloc(sizeof(struct GraphRep));
    if (g == NULL) {
        return NULL;
    }

    g->nV = nV;
    g->nE = 0;
    g->edges = malloc(nV * sizeof(int *));
    if (g->edges == NULL) {
        free(g);
        return NULL;
    }

    for (Vertex s = 0; s < nV; s++) {
        g->edges[s] = malloc(nV * sizeof(int));
        if (g->edges[s] == NULL) {
            for (Vertex row = 0; row < s; row++) {
                free(g->edges[row]);
            }
            free(g->edges);
            free(g);
            return NULL;
        }
        for (Vertex d = 0; d < nV; d++) {
            g->edges[s][d] = 0;
        }
    }

    return g;
}

void GraphFree(Graph g) {
    for (Vertex s = 0; s < g->nV; s++) {
        free(g->edges[s]);
    }
    free(g->edges);
    free(g);
}

void GraphInsertEdge(Graph g, Vertex s, Vertex d) {
    assert(s >= 0 && s < g->nV);
    assert(d >= 0 && d < g->nV);

    if (g->edges[s][d] == 0) {
        g->edges[s][d] = 1;
        g->nE++;
    }
}

bool GraphIsAdjacent(Graph g, Vertex s, Vertex d) {
    assert(s >= 0 && s < g->nV);
    assert(d >= 0 && d < g->nV);

    return g->edges[s][d] != 0;
}

void GraphShow(Graph g) {
    printf("Number of vertices: %d\n", g->nV);
    printf("Number of edges: %d\n", g->nE);
    for (Vertex s = 0; s < g->nV; s++) {
        for (Vertex d = 0; d < g->nV; d++) {
            if (g->edges[s][d] != 0) {
                printf("%d -> %d\n", s, d);
            }
        }
    }
}

int GraphNumVertices(Graph g) {
    return g->nV;
}
