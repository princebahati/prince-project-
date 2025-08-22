
function calculateOrderTotal(items, taxRate, discountPercent) {
     let subtotal = 0;

     for (let i = 0;  i< items.length; i++) 
        subtotal += items[i].price;
     


     const discountAmount = subtotal * (discountPercent / 100);
     const discountedSubtotal = subtotal - discountAmount;
     const taxAmount = discountedSubtotal * taxRate;
     const finalTotal = discountedSubtotal + taxAmount;

      
      const orderSummary = {
        subtotal: subtotal,                        
        discountAmount: discountAmount,
        discountedSubtotal: discountedSubtotal,
        taxAmount: taxAmount,
        finalTotal: finalTotal
      };

   return orderSummary;

}


const shoppingCart = [
    { name: "Laptop", price: 999.99 },
    { name: "Mouse", price: 49.99 },
    { name: "Keyboard", price: 89.99 }
];


const salesTaxRate = 0.08;   // Define tax rate as a decimal (8% = 0.08)
const discountPercentage = 15;  // discount percentage as a whole number
const orderResult = calculateOrderTotal(shoppingCart, salesTaxRate, discountPercentage);


console.log("Order Summary:");
console.log("subtotal: RWF" + orderResult.subtotal.toFixed(2));
console.log("Discount Amount: RWF" + orderResult.discountAmount.toFixed(2));
console.log("Discounted Subtotal: RWF" + orderResult.discountedSubtotal.toFixed(2));
console.log("Tax Amount: RWF" + orderResult.taxAmount.toFixed(2));
console.log("Final Total: RWF" + orderResult.finalTotal.toFixed(2));
console.log("Thank you for your order!");