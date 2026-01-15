class Node {
  constructor(data) {
    this.data = data;
    this.parent = null;
    this.children = [];
  }
}

function generateMoves(arr) {
  const moves = [];

  moves.push([arr[0] + 1, arr[1] + 2]);
  moves.push([arr[0] + -1, arr[1] + 2]);
  moves.push([arr[0] + 2, arr[1] + 1]);
  moves.push([arr[0] + -2, arr[1] + 1]);
  moves.push([arr[0] + -2, arr[1] + -1]);
  moves.push([arr[0] + -1, arr[1] + -2]);
  moves.push([arr[0] + 2, arr[1] + -1]);
  moves.push([arr[0] + 1, arr[1] + -2]);

  const filterdMoves = moves.filter(
    (item) => item[0] >= 0 && item[1] >= 0 && item[0] < 8 && item[1] < 8
  );

  return filterdMoves;
}

function knightMoves(start, end) {
  let root = new Node(start);
  root.children.push(...generateMoves(root.data));

  let ans;

  let queue = [];
  queue.push(root);
  const V = 64;
  const visited = new Array(V).fill(false);
  visited[root.data] = true;

  while (queue.length !== 0) {
    let cur = queue[0];

    if (cur.data[0] === end[0] && cur.data[1] === end[1]) {
      ans = cur;
      break;
    }

    for (const x of cur.children) {
      if (!visited[x]) {
        visited[x] = true;
        const newNode = new Node(x);
        newNode.parent = cur;
        newNode.children.push(...generateMoves(newNode.data));
        queue.push(newNode);
      }
    }

    queue.shift();
  }

  const final = [];

  while (ans) {
    final.push(ans.data);
    ans = ans.parent;
  }

  final.reverse();

  console.log(`> knightMoves([${start}],[${end}])`);
  console.log(`=> You made it in ${final.length} moves! Here's your path:`);
  for (let i = 0; i < final.length; i++) {
    console.log(final[i]);
  }

  return;
}
