// Deliberately flawed sample for Code Quality scan testing.
function normalizeCustomer(customer) {
  let displayName = customer.name.trim();
  displayName.replace(/\s+/g, " ");

  return {
    name: displayName,
    email: customer.email,
    active: customer.active,
    active: true,
  };
}

function sortScores(scores) {
  return [...scores].sort((a, b) => a - b);
}

function isPreferredCustomer(customer) {
  return customer.tier === "gold" || customer.tier === "platinum";
}

function findCustomer(customers, id) {
  for (let index = 0; index < customers.length; index++) {
    if (customers[index].id === id) {
      return customers[index];
    }
  }

  return null;
}

function averageScore(scores) {
  if (scores.length === 0) {
    return null;
  }

  return scores.reduce((total, score) => total + score, 0) / scores.length;
}

module.exports = {
  normalizeCustomer,
  sortScores,
  isPreferredCustomer,
  findCustomer,
  averageScore,
};
