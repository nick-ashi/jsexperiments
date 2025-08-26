function max(...numbers) {
    let result = -Infinity;
    for (let num of numbers) {
        if (num > result) {
            result = num;
        }
    }
    return result;
}

let numArr = [1, 42, 5, 2, 3, 12, 102, -5, -50]

console.log(max(...numArr));

let coords = {x: -10, y:72}
console.log({...coords, z: 45})