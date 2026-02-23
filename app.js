import fetchify from "./fetchify.js"

const api = fetchify.create({
    baseURL: 'https://dummyjson.com',
    timeout: 1000,
    headers: { 'Content-Type' : 'application/json'},
})

async function main() {
    const response = await api.get('/products'); 
    const data = await response.json();
    console.log(data);
}

main();