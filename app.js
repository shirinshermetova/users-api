let search = document.getElementById("search")
let list = document.getElementById("list")
let users = []

async function getUsers() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/users")
        console.log(response);
        users = await response.json()
        console.log(users);
        renderData(users)
    }
    catch (error) {
        console.error('Xatolik', error);

    }
}
function renderData(data) {
    list.innerHTML = data.map((user) => `<li>${user.name}</li>`).join("")
}
getUsers()