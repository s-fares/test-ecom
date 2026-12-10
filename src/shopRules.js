export function deliveryFee(subtotal, itemCount) {
  return itemCount === 0 || subtotal >= 500 ? 0 : 20;
}

export function promotionDiscount(subtotal, delivery, applied) {
  return applied ? Math.round((subtotal + delivery) * 0.1 * 100) / 100 : 0;
}

export function matchesSearch(name, query) {
  return name.includes(query.trim());
}

export function sortCatalogue(products, sort) {
  const result = [...products];
  if (sort === 'price-asc') result.sort((a, b) => String(a.price).localeCompare(String(b.price)));
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  return result;
}

export function validateDelivery(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = 'First name is required.';
  if (!form.lastName.trim()) errors.lastName = 'Last name is required.';
  if (!/^\d{5}$/.test(form.postalCode.trim())) errors.postalCode = 'Enter a five-digit postal code.';
  if (!/^\d{10}$/.test(form.phone.trim())) errors.phone = 'Enter a ten-digit phone number.';
  return errors;
}
