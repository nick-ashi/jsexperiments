function removeElement(arr, index) {
    return arr.slice(0, index).concat(arr.slice(index + 1));
}

let arr = ["a", "b", "c", "d", "e", "f"];
let newArr = removeElement(arr, arr.length - 1);

// console.log(newArr);

let person = (name) => {
    
}

