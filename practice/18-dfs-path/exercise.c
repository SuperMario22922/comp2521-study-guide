#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

/*
weakness

i mixed up the direction of the edges. g->edges[v] gives the arrows leaving
v, and curr->v is already the destination. i can walk that one list once.

at first i only marked the neighbours, so i could go one edge away.
call the helper on each unvisited neighbour and mark it on entry.
check visited before recursing so a cycle cant make me go around again.

my continue skipped curr = curr->next and got stuck on the same edge.
initialise visited to false, then save visited[target] before freeing
the array and returning the answer.
*/

void hasPathHelper(Graph g, int v, bool *visited);

bool hasPath(Graph g, int start, int target) {
    // TODO: Write your code here.

    bool *visited = malloc(sizeof(bool) * g->nV);
    for (int i = 0; i < g->nV; i++) {
        visited[i] = false;
    }

    hasPathHelper(g, start, visited);

    if (visited[target] == true) {
        return true;
    }

    return false;
}

void hasPathHelper(Graph g, int v, bool *visited) {
    visited[v] = true;

    for (int i = 0; i < g->nV; i++) {
        struct adjNode *curr = g->edges[v];

        while (curr != NULL) {
            if (curr->v == i && visited[i] == false) {
                visited[i] = true;
                hasPathHelper(g, i, visited);
            }

            curr = curr->next;
        }
    }

}