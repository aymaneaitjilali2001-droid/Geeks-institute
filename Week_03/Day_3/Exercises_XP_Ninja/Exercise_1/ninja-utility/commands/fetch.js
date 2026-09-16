import axios from "axios";

export function fetchData() {
    axios.get("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => {
            console.log(response.data);
        })
        .catch(error => {
            console.log(error.message);
        });
}