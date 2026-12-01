#ifndef BST_H
#define BST_H

typedef struct node *BSTree;

struct node {
    int value;
    struct node *left;
    struct node *right;
};

#endif
