function placeOrder() {
    const now = new Date();
    
    let custName = prompt("Welcome! Please enter your name.");
    if (custName === null || custName.trim() === "") {
        alert("Name is required.");
        return;
    }

    let receiptItems = "";
    let subtotal = 0;
    let addItems = true;

    while(addItems) {
        let custChoice = prompt(
        "Enter item number to order: \n" + 
        " 1. Butter Naan     ₹65 \n" +
        " 2. Masala Dosa   ₹90 \n" +
        " 3. Veg Biryani      ₹120\n" +
        " 4. Jeera Rice        ₹140\n" +
        " 5. Dal Tadka        ₹160\n" 
    );

    let ItemName = "";
    let itemPrice = 0;

    switch (custChoice) {
        case "1": 
            ItemName = "Butter Naan";
            itemPrice = 55;
            break;
        case "2": 
            ItemName = "Masala Dosa";
            itemPrice = 90;
            break;
        case "3": 
            ItemName = "Veg Biryani";
            itemPrice = 120;
            break;
        case "4": 
            ItemName = "Jeera Rice";
            itemPrice = 140;
            break;
        case "5": 
            ItemName = "Dal Tadka";
            itemPrice = 160;
            break;
        default: 
            alert("invalid item choice! Please enter item number from the list.");
            continue; 
        }
        let qtyInput = prompt("How many " + ItemName + "(s) would you like?");
        let quantity = Number(qtyInput);

        if (qtyInput === null || qtyInput.trim() === "" || isNaN(quantity) || quantity <= 0) {
            alert("Error: Please enter valid number.");
            continue;
        }
        
        let Itemtotal = itemPrice * quantity;
        subtotal += Itemtotal;
        receiptItems += ItemName + "        ₹" + itemPrice + "     " + quantity + "\n";
        

        let reselect = prompt("Order anything else?\n" + 
            "Type: \n 1. for Yes, show menu. \n 2. for No, generate my bill."
        );

        if (reselect !== "1") {
            addItems = false;
        }
    }

    let tax = subtotal * 0.05;
    let total = subtotal + tax;

    alert(
    "========= RECEIPT =========\n" + 
    "Customer Name: " + custName + "\n" + 
    "---------------------------\n" + 
    receiptItems +
    "---------------------------\n" + 
    "Subtotal: ₹" + subtotal.toFixed(2) + "\n" +
    "GST (5%): ₹" + tax.toFixed(2) + "\n" +
    "Total Bill: ₹" + total.toFixed(2) + "\n" + 
    "===========================\n" + 
    now.toLocaleDateString() + " " + now.toLocaleTimeString()
);
    
}

