'use strict';

function fibsRec(size, sequence = [0, 1]) {
  if (size <= 0) {
    return [];
  } else if (size === 1) {
    return [0];
  } else if (sequence.length === size) {
    return sequence;
  } else {
    const prev1Number = sequence[sequence.length - 2];
    const prev2Number = sequence[sequence.length - 1];
    const nextNumber = prev1Number + prev2Number;
    return fibsRec(size, [...sequence, nextNumber]);
  }
}

console.log(fibsRec(8));
