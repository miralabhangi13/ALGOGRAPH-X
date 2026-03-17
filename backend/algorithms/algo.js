const algorithms = [

/* GRAPH ALGORITHMS */

{
    id: "bfs",
    name: "BFS",
    steps: [
        { text: "Start at root node", status: "completed" },
        { text: "Visit neighbors level by level", status: "current" },
        { text: "Add nodes to queue", status: "pending" }
    ],
    timeComplexity: "O(V + E)"
},

{
    id: "dfs",
    name: "DFS",
    steps: [
        { text: "Start at root node", status: "completed" },
        { text: "Explore deeper recursively", status: "current" },
        { text: "Backtrack when no neighbors left", status: "pending" }
    ],
    timeComplexity: "O(V + E)"
},

{
    id: "dijkstra",
    name: "Dijkstra",
    steps: [
        { text: "Initialize distances", status: "completed" },
        { text: "Pick node with smallest distance", status: "current" },
        { text: "Update neighbor distances", status: "pending" }
    ],
    timeComplexity: "O((V + E) log V)"
},

{
    id: "bellman-ford",
    name: "Bellman-Ford",
    steps: [
        { text: "Initialize distances", status: "completed" },
        { text: "Relax all edges V-1 times", status: "current" },
        { text: "Detect negative cycles", status: "pending" }
    ],
    timeComplexity: "O(VE)"
},

{
    id: "floyd-warshall",
    name: "Floyd-Warshall",
    steps: [
        { text: "Initialize distance matrix", status: "completed" },
        { text: "Update shortest paths using intermediate nodes", status: "current" },
        { text: "Complete all-pairs shortest paths", status: "pending" }
    ],
    timeComplexity: "O(V³)"
},

/* SORTING ALGORITHMS */

{
    id: "bubble-sort",
    name: "Bubble Sort",
    steps: [
        { text: "Compare adjacent elements", status: "completed" },
        { text: "Swap if out of order", status: "current" },
        { text: "Repeat until sorted", status: "pending" }
    ],
    timeComplexity: "O(n²)"
},

{
    id: "selection-sort",
    name: "Selection Sort",
    steps: [
        { text: "Find minimum element", status: "completed" },
        { text: "Swap with first unsorted", status: "current" },
        { text: "Repeat for remaining elements", status: "pending" }
    ],
    timeComplexity: "O(n²)"
},

{
    id: "insertion-sort",
    name: "Insertion Sort",
    steps: [
        { text: "Pick next element", status: "completed" },
        { text: "Insert into sorted portion", status: "current" },
        { text: "Shift larger elements right", status: "pending" }
    ],
    timeComplexity: "O(n²)"
},

{
    id: "merge-sort",
    name: "Merge Sort",
    steps: [
        { text: "Divide array into halves", status: "completed" },
        { text: "Recursively sort halves", status: "current" },
        { text: "Merge sorted halves", status: "pending" }
    ],
    timeComplexity: "O(n log n)"
},

{
    id: "quick-sort",
    name: "Quick Sort",
    steps: [
        { text: "Choose pivot", status: "completed" },
        { text: "Partition array", status: "current" },
        { text: "Recursively sort partitions", status: "pending" }
    ],
    timeComplexity: "O(n log n)"
},

/* SEARCHING */

{
    id: "binary-search",
    name: "Binary Search",
    steps: [
        { text: "Check middle element", status: "completed" },
        { text: "Discard half of array", status: "current" },
        { text: "Repeat until found", status: "pending" }
    ],
    timeComplexity: "O(log n)"
},

{
    id: "linear-search",
    name: "Linear Search",
    steps: [
        { text: "Start from first element", status: "completed" },
        { text: "Compare each element", status: "current" },
        { text: "Stop when found", status: "pending" }
    ],
    timeComplexity: "O(n)"
},

/* TREE ALGORITHMS */

{
    id: "binary-tree-inorder",
    name: "Binary Tree Traversal (Inorder)",
    steps: [
        { text: "Traverse left subtree", status: "completed" },
        { text: "Visit root", status: "current" },
        { text: "Traverse right subtree", status: "pending" }
    ],
    timeComplexity: "O(n)"
},

{
    id: "binary-tree-preorder",
    name: "Binary Tree Traversal (Preorder)",
    steps: [
        { text: "Visit root", status: "completed" },
        { text: "Traverse left subtree", status: "current" },
        { text: "Traverse right subtree", status: "pending" }
    ],
    timeComplexity: "O(n)"
},

{
    id: "binary-tree-postorder",
    name: "Binary Tree Traversal (Postorder)",
    steps: [
        { text: "Traverse left subtree", status: "completed" },
        { text: "Traverse right subtree", status: "current" },
        { text: "Visit root", status: "pending" }
    ],
    timeComplexity: "O(n)"
},

/* DYNAMIC PROGRAMMING */

{
    id: "fibonacci-dp",
    name: "Fibonacci DP",
    steps: [
        { text: "Define base cases", status: "completed" },
        { text: "Build table bottom-up", status: "current" },
        { text: "Return final value", status: "pending" }
    ],
    timeComplexity: "O(n)"
},

{
    id: "knapsack",
    name: "Knapsack (0/1)",
    steps: [
        { text: "Initialize DP table", status: "completed" },
        { text: "Fill table using recurrence", status: "current" },
        { text: "Retrieve optimal value", status: "pending" }
    ],
    timeComplexity: "O(nW)"
}

];

module.exports = algorithms;