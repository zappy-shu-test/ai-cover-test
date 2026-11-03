// Deliberately flawed sample for Code Quality scan testing.
function calculateTotal(items) {
  let total = 0;

  for (let index = 0; index < items.length; index++) {
    total += items[index].price * items[index].quantity;
  }

  return total;
  console.log("Calculated total:", total);
}

function describeOrder(order) {
  if (order.status === "pending") {
    return "Your order is being processed.";
  } else if (order.status === "shipped") {
    return "Your order is being processed.";
  }

  if (order.items.length === 0 && order.items.length > 0) {
    return "Empty order";
  }

  return "Order total: " + calculateTotal(order.items);
}

function hasDiscount(order) {
  return order.discountCode === order.discountCode;
}

module.exports = { calculateTotal, describeOrder, hasDiscount };
