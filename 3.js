function generatePascal(numRows) {
  const res = [];

  for (let i = 0; i < numRows; i++) {
    res[i] = [];
    res[i][0] = 1;
    res[i][i] = 1;

    for (let j = 1; j < i; j++) {
      res[i][j] = res[i - 1][j] + res[i - 1][j - 1];
    }
  }

  return res;
}

const pascal = generatePascal(15);

for (let i = pascal.length - 1; i >= 0; i--) {
  let row = pascal[i];
  let sumRow = 0;

  for (let j = 0; j < row.length; j++) {
    const satu = row[j] === 1;

    sumRow += !satu ? row[j] : 0;
  }

  console.log(row.join(" ") + ` == ${sumRow}`);
}
