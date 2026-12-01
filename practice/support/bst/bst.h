#ifndef BST_H
#define BST_H

typedef struct node *BSTree;

struct node {
    int key;
    struct node *left;
    struct node *right;
};

#endif
