function findPairs(nums, target) {
  const seen = new Set();
  const result = [];

  for (const num of nums) {
    const complement = target - num;
    if (seen.has(complement)) {
      const pair = [Math.min(num, complement), Math.max(num, complement)];

      if (!result.some(([a, b]) => a === pair[0] && b === pair[1])) {
        result.push(pair);
      }
    }
    seen.add(num);
  }

  return result;
}

console.log(findPairs([1, 2, 3, 4, 5], 6));
// Output: [ [1,5], [2,4] ]
