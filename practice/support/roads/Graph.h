#ifndef GRAPH_H
#define GRAPH_H

#include <stdbool.h>

typedef struct graph *Graph;

struct graph {
    int nV;
    int numStdEdges;
    int numFastEdges;
    bool **stdEdges;
    bool **fastEdges;
};

typedef int Vertex;

typedef enum { NO_ROAD = ' ', STD_ROAD = 's', FAST_ROAD = 'f' } Road;

typedef struct edge {
    Vertex v;
    Vertex w;
} Edge;

Graph GraphNew(int nV);
void GraphAddEdge(Graph g, Edge e, Road t);
void GraphRemoveEdge(Graph g, Edge e, Road t);
void GraphFree(Graph g);
void GraphShow(Graph g);

#endif
