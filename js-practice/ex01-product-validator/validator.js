export function getProductErrors(product) {
  if(!product || typeof product !== "object" || Array.isArray(product)) {
    return [`[BAD_TYPE] product=${String(product)} (${typeof product}), expected object`];
  }

  const errors = [];

  if (typeof product.name !== "string") {
    errors.push(`[BAD_TYPE] name=${String(product.name)} is ${typeof product.name}`);
  } else if (product.name.trim() === "") {
    errors.push(`[EMPTY] name=${JSON.stringify(product.name)}`);
  }

  if (typeof product.price !== "number" || !Number.isFinite(product.price)) {
    errors.push(`[BAD_TYPE] price=${String(product.price)} is ${typeof product.price}`);
  } else if (product.price <= 0) {
    errors.push(`[OUT_OF_RANGE] price=${product.price}`);
  }

  if (typeof product.inStock !== "boolean") {
    errors.push(`[BAD_TYPE] inStock=${String(product.inStock)} is ${typeof product.inStock}`);
  }

  return errors;
}

export function isValidProduct(product) {
  return getProductErrors(product).length === 0;
}

export function getValidAvailableProducts(products) {
  return products.filter((product) => isValidProduct(product) && product.inStock);
}