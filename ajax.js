
//1
console.log("AJAX - метод использования JS для отправки запроса без перезагрузки, JS код использует AJAX(часто через fetch или XMLHttpRequest) чтобы отправить HTTP запрос, серверу. Такой метод можно встретить в Google")

//2


 const req = new XMLHttpRequest();

 req.onload = function() {
    console.log("Loaded")
    const data = JSON.parse(this.responseText)
    data.forEach(post => {
        console.log(post.title) //This code takes each post from the server’s array and prints its title in the console, one by one.
    });
 }
 req.onerror = function () {
    console.log("Error")
    console.log(this)
 }

 req.open("GET", "https://jsonplaceholder.typicode.com/posts");
 req.send();

 

