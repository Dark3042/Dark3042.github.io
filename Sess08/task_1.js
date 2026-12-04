
function bubbleSort(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - 1 - i; j++) {

            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];

                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                swapped = true;
            }
        }

        // Якщо замін не було — масив уже відсортований
        if (!swapped) {
            break;
        }
    }

    return arr;
}

let numbers = [8, 3, 12, 1, 6, 4];

console.log("До сортування:", numbers);
console.log("Після сортування:", bubbleSort(numbers));
