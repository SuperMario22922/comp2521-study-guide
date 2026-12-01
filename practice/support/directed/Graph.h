#ifndef GRAPH_H
#define GRAPH_H

#include <stdbool.h>

typedef struct GraphRep *Graph;

struct GraphRep {
    int **edges;
    int nV;
    int nE;
};

typedef int Vertex;

Graph GraphNew(int nV);
void GraphFree(Graph g);
int GraphNumVertices(Graph g);
void GraphInsertEdge(Graph g, Vertex s, Vertex d);
bool GraphIsAdjacent(Graph g, Vertex s, Vertex d);
void GraphShow(Graph g);

#endif
