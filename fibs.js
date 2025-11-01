'use strict';

function fibs(size) {
  if (size <= 0) {
    return [];
  } else if (size === 1) {
    return [0];
  } else {
    const sequence = [0, 1];
    for (let i = 2; i < size; i++) {
      sequence.push(sequence[i - 2] + sequence[i - 1]);
    }
    return sequence;
  }
}

console.log(fibs(8));
