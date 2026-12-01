#include "Graph.h"

#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

Graph GraphNew(int nV) {
    assert(nV > 0);

    Graph g = malloc(sizeof(struct graph));
    if (g == NULL) {
        return NULL;
    }

    g->edges = malloc(nV * sizeof(struct adjNode *));
    if (g->edges == NULL) {
        free(g);
        return NULL;
    }

    g->nV = nV;
    g->nE = 0;
    for (Vertex v = 0; v < nV; v++) {
        g->edges[v] = NULL;
    }

    return g;
}

void GraphFree(Graph g) {
    for (Vertex v = 0; v < g->nV; v++) {
        struct adjNode *curr = g->edges[v];
        while (curr != NULL) {
            struct adjNode *next = curr->next;
            free(curr);
            curr = next;
        }
    }

    free(g->edges);
    free(g);
}

int GraphNumVertices(Graph g) {
    return g->nV;
}

void GraphInsertEdge(Graph g, Vertex v, Vertex w) {
    assert(v >= 0 && v < g->nV);
    assert(w >= 0 && w < g->nV);

    struct adjNode *curr = g->edges[v];
    while (curr != NULL) {
        if (curr->v == w) {
            return;
        }
        curr = curr->next;
    }

    struct adjNode *node = malloc(sizeof(struct adjNode));
    if (node == NULL) {
        fprintf(stderr, "Unable to allocate an adjacency node.\n");
        exit(EXIT_FAILURE);
    }

    node->v = w;
    node->next = g->edges[v];
    g->edges[v] = node;
    g->nE++;
}

void GraphShow(Graph g) {
    for (Vertex v = 0; v < g->nV; v++) {
        printf("%d:", v);
        struct adjNode *curr = g->edges[v];
        while (curr != NULL) {
            printf(" %d", curr->v);
            curr = curr->next;
        }
        putchar('\n');
    }
}
