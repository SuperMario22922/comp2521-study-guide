#include "Graph.h"

#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

static void freeMatrix(bool **matrix, int nV) {
    if (matrix != NULL) {
        for (Vertex v = 0; v < nV; v++) {
            free(matrix[v]);
        }
        free(matrix);
    }
}

static bool **newMatrix(int nV) {
    bool **matrix = malloc(nV * sizeof(bool *));
    if (matrix == NULL) {
        return NULL;
    }

    for (Vertex v = 0; v < nV; v++) {
        matrix[v] = malloc(nV * sizeof(bool));
        if (matrix[v] == NULL) {
            freeMatrix(matrix, v);
            return NULL;
        }
        for (Vertex w = 0; w < nV; w++) {
            matrix[v][w] = false;
        }
    }

    return matrix;
}

Graph GraphNew(int nV) {
    assert(nV > 0);
    Graph g = malloc(sizeof(struct graph));
    if (g == NULL) {
        return NULL;
    }

    g->nV = nV;
    g->numStdEdges = 0;
    g->numFastEdges = 0;
    g->stdEdges = newMatrix(nV);
    g->fastEdges = newMatrix(nV);
    if (g->stdEdges == NULL || g->fastEdges == NULL) {
        GraphFree(g);
        return NULL;
    }

    return g;
}

void GraphAddEdge(Graph g, Edge e, Road t) {
    assert(e.v >= 0 && e.v < g->nV);
    assert(e.w >= 0 && e.w < g->nV);
    assert(e.v != e.w);
    assert(t == STD_ROAD || t == FAST_ROAD);

    if (t == STD_ROAD && !g->stdEdges[e.v][e.w]) {
        g->stdEdges[e.v][e.w] = true;
        g->stdEdges[e.w][e.v] = true;
        g->numStdEdges++;
    } else if (t == FAST_ROAD && !g->fastEdges[e.v][e.w]) {
        g->fastEdges[e.v][e.w] = true;
        g->fastEdges[e.w][e.v] = true;
        g->numFastEdges++;
    }
}

void GraphRemoveEdge(Graph g, Edge e, Road t) {
    assert(e.v >= 0 && e.v < g->nV);
    assert(e.w >= 0 && e.w < g->nV);
    assert(t == STD_ROAD || t == FAST_ROAD);

    if (t == STD_ROAD && g->stdEdges[e.v][e.w]) {
        g->stdEdges[e.v][e.w] = false;
        g->stdEdges[e.w][e.v] = false;
        g->numStdEdges--;
    } else if (t == FAST_ROAD && g->fastEdges[e.v][e.w]) {
        g->fastEdges[e.v][e.w] = false;
        g->fastEdges[e.w][e.v] = false;
        g->numFastEdges--;
    }
}

void GraphFree(Graph g) {
    freeMatrix(g->stdEdges, g->nV);
    freeMatrix(g->fastEdges, g->nV);
    free(g);
}

void GraphShow(Graph g) {
    for (Vertex v = 0; v < g->nV; v++) {
        for (Vertex w = v + 1; w < g->nV; w++) {
            if (g->stdEdges[v][w]) {
                printf("%d %d %c\n", v, w, STD_ROAD);
            }
            if (g->fastEdges[v][w]) {
                printf("%d %d %c\n", v, w, FAST_ROAD);
            }
        }
    }
}
