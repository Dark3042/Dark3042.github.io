
function selectionSort(arr) {

    for (let i = 0; i < arr.length - 1; i++) {

        let minIndex = i;

        // Шукаємо найменший елемент
        for (let j = i + 1; j < arr.length; j++) {

            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Міняємо місцями знайдений мінімум
        if (minIndex !== i) {
            let temp = arr[i];

            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }

    return arr;
}

let numbers = [29, 10, 14, 37, 13, 5];

console.log("До сортування:", numbers);
console.log("Після сортування:", selectionSort(numbers));
