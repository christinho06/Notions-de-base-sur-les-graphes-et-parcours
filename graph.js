class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adjacencyList = {};
  }

  // Ajouter un sommet
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  // Ajouter une arête
  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);

    if (!this.adjacencyList[v1].includes(v2)) {
      this.adjacencyList[v1].push(v2);
    }

    if (!this.directed && !this.adjacencyList[v2].includes(v1)) {
      this.adjacencyList[v2].push(v1);
    }
  }

  // Supprimer une arête
  removeEdge(v1, v2) {
    this.adjacencyList[v1] = this.adjacencyList[v1].filter((n) => n !== v2);

    if (!this.directed) {
      this.adjacencyList[v2] = this.adjacencyList[v2].filter((n) => n !== v1);
    }
  }

  // Vérifier l'existence d'une arête
  hasEdge(v1, v2) {
    return (
      this.adjacencyList[v1] !== undefined &&
      this.adjacencyList[v1].includes(v2)
    );
  }

  // Afficher le graphe
  display() {
    const type = this.directed ? "Orienté" : "Non orienté";
    console.log(`\nGraphe (${type}) :`);
    for (const vertex in this.adjacencyList) {
      const neighbors = this.adjacencyList[vertex].join(", ") || "aucun";
      console.log(`  ${vertex} -> [ ${neighbors} ]`);
    }
  }

  // Parcours en profondeur (DFS) — récursif
  dfs(start) {
    const visited = new Set();
    const order = [];

    const explore = (vertex) => {
      visited.add(vertex);
      order.push(vertex);

      for (const neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          explore(neighbor);
        }
      }
    };

    if (this.adjacencyList[start] !== undefined) {
      explore(start);
    }

    console.log(`\nDFS depuis "${start}" : ${order.join(" -> ")}`);
    return order;
  }

  // Parcours en largeur (BFS) — itératif avec file
  bfs(start) {
    if (this.adjacencyList[start] === undefined) return [];

    const visited = new Set();
    const order = [];
    const queue = [start];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      order.push(vertex);

      for (const neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log(`BFS depuis "${start}" : ${order.join(" -> ")}`);
    return order;
  }
}


// ─── TESTS ───────────────────────────────────────────────────────────────────

console.log("══════════════════════════════════════");
console.log("  TEST 1 : Graphe NON ORIENTÉ");
console.log("══════════════════════════════════════");

const g = new Graph();

g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "D");
g.addEdge("C", "D");
g.addEdge("D", "E");

g.display();

g.dfs("A");
g.bfs("A");

console.log(`\nhasEdge("A", "B") : ${g.hasEdge("A", "B")}`);
console.log(`hasEdge("A", "E") : ${g.hasEdge("A", "E")}`);

console.log("\nSuppression de l'arête A-B...");
g.removeEdge("A", "B");
g.display();

g.dfs("A");
g.bfs("A");


console.log("\n══════════════════════════════════════");
console.log("  TEST 2 : Graphe ORIENTÉ");
console.log("══════════════════════════════════════");

const dg = new Graph(true);

dg.addEdge("X", "Y");
dg.addEdge("X", "Z");
dg.addEdge("Y", "Z");
dg.addEdge("Z", "W");

dg.display();

dg.dfs("X");
dg.bfs("X");

console.log(`\nhasEdge("Y", "X") : ${dg.hasEdge("Y", "X")} (orienté → false attendu)`);
console.log(`hasEdge("X", "Y") : ${dg.hasEdge("X", "Y")} (orienté → true attendu)`);
