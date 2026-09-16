const { products } = require("./products");

const findproductbyname8 = (name) => {
    let product = products.filter((product) => product.name === name);

    if (product.length > 0) {
        return product;
    } else {
        return "Product not found";
    }
};

console.log(findproductbyname8("Laptop"));
console.log(findproductbyname8("T-Shirt"));
console.log(findproductbyname8("catchup"));