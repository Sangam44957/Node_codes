let x = 3;
let y = 5;  
let result = x + y;
async function fetchData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log('An error occurred', error);
    }
}

fetchData();
console.log(result);