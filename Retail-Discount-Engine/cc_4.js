let products = [
    {name: "Keyboard",
    category: "electronics",
        price: 45,
        inventory: 15,
    },
    {
        name: "T-shirt",
        category: "apparel",
        price: 25,
        inventory: 27,
    },
    {
        name: "Orange Juice",
        category: "groceries",
        price: 12,
        inventory: 35,
    },
    {
        name: "Table",
        category: "household",
        price: 85,
        inventory: 15,
    },
    {
        name: "Treadmill",
        category: "fitness",
        price: 120,
        inventory: 10,
    }
];
for  (let product of products) {
    let discount = 0;

    switch (product.category) {
        case "electronics":
            discount = 0.2;
            break;
        case "apparel":
            discount = 0.15;
            break;
        case "groceries":
            discount = 0.1;
            break;
        case "household":
            discount = 0.1;
            break;
            default: discount = 0;
    }
    product.price = product.price * (1 - discount);
}
    let customers = ["regular", "student", "senior"];
    for (let i = 0; i < customers.length; i++) {
        let totalCartvalue = 0;
        let customerType = customers[i];
    
    for (let product of products) 
        if (product.inventory > 0) {
            totalCartvalue += product.price;
            product.inventory--; 
        }
    
    let extraoff = 0;
    if (customerType === "student") {
        extraoff = 0.05;
    } else if (customerType === "senior") {
        extraoff = 0.07;
    }
totalCartvalue = totalCartvalue * (1 - extraoff);

   console.log(`Customer ${i + 1}: (${customerType}): Total Cart Value: $${totalCartvalue.toFixed(2)}`);
    }
    console.log("Single Product Details (After Discounts):");
    let singleProduct = products[0];
    for (let key in singleProduct) {
        console.log(`${key}: ${singleProduct[key]}`);
    }
    console.log("All Products Details (After Discounts):");
    for (let [index, product] of Object.entries(products)) {
        let {name, category, price, inventory} = product; 
        console.log(`Product ${index + 1}: Name: ${product.name}, Category: ${product.category}, Price: $ ${product.price.toFixed(1)}, Inventory remaining: ${product.inventory.toFixed(1)}`);
     }