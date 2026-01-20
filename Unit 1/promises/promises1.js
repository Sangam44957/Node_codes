let x = 3;
let y = 5;  
fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(response => response.json())
    .then(json => console.log(json))
    .catch(error => console.log('An error occurred', error));
console.log(x + y);