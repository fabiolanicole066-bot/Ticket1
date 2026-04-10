function shippingCost() {
    const total = parseFloat(document.getElementById("totalOrder").value);
    const isPremium = document.getElementById("isPremium").value === "true";
    let shipping = 0;

    if (isNaN(total) || total <= 0) {
        document.getElementById("shippingCost").innerText = "Please enter a valid total.";
        return;
    }

    if (isPremium) {
        shipping = 0;
    } else {
        if (total >= 50) {
            shipping = 0;
        } else if (total >= 25) {
            shipping = 5;
        } else {
            shipping = 10;
        }
    }

    document.getElementById("shippingCost").innerText = `Shipping cost: $${shipping}`;
}