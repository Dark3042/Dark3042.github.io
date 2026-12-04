
function insertionSort(arr) {

    for (let i = 1; i < arr.length; i++) {

        let currentElement = arr[i];
        let j = i - 1;

        // Зсуваємо більші елементи вправо
        while (j >= 0 && arr[j] > currentElement) {

            arr[j + 1] = arr[j];

            j--;
        }

        // Вставляємо елемент на правильну позицію
        arr[j + 1] = currentElement;
    }

    return arr;
}

let numbers = [9, 4, 7, 2, 8, 1];

console.log("До сортування:", numbers);
console.log("Після сортування:", insertionSort(numbers));
