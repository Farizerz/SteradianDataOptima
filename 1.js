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

for (const row of pascal) {
  let newRow = [];

  for (let i = 0; i < row.length; i++) {
    const satu = row[i] === 1;

    newRow.push(
      !satu ? (row[i] % 2 === 0 ? `${row[i]}gn` : `${row[i]}gj`) : row[i]
    );
  }

  console.log(newRow.join(" "));
}
