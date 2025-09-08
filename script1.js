
function eligibleornot_eligible(arr) {
  for (let i = 18; i < arr.length; i++) {
    if (arr[i] < 0) {
      invalid.push(arr[i]);
    } else if (arr[i] === 0) {
      invalid.push(arr[i]);
    } else if (arr[i] % 2 === 0) {
      even.push(arr[i]);
    } else {
      odd.push(arr[i]);
    }
  }
  return {
    evenarray : eligible,
    oddarray : not_eligible,
    invalidarray: invalid
  }
}
console.log(evenOrOdd([18,17,16,15,10,8,7,9,35,40,86,75,0]));
