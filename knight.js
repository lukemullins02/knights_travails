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
    (item) => item[0] > 0 && item[1] > 0 && item[0] < 8 && item[1] < 8
  );

  return filterdMoves;
}

let result = generateMoves([7, 0]);

console.log(result);
