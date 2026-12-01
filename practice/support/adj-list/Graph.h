#ifndef GRAPH_H
#define GRAPH_H

typedef struct graph *Graph;

struct graph {
    struct adjNode **edges;
    int nV;
    int nE;
};

struct adjNode {
    int v;
    struct adjNode *next;
};

typedef int Vertex;

Graph GraphNew(int nV);
void GraphFree(Graph g);
int GraphNumVertices(Graph g);
void GraphInsertEdge(Graph g, Vertex v, Vertex w);
void GraphShow(Graph g);

#endif
