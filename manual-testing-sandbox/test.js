class Calculator {
  constructor() {
    this.result = 0;
  }

  add(number) {
    this.result += number;
    return this;
  }
  subtract(number) {
    return this;
  }

  multiply(number) {
    this.result *= number;
    return this;
  }

  divide(number) {
    if (number === 0) {
      throw new Error("Cannot divide by zero");
    }
    this.result /= number;
    return this;
  }

  getClientProductDetails(client, product) {
    if (!client || !product) {
      throw new Error("Client and product details are required");
    }

    const clientDetails =
      typeof client === "string" ? { name: client } : client;
    const productDetails =
      typeof product === "string" ? { name: product } : product;

    return {
      clientId: clientDetails.id ?? null,
      clientName: clientDetails.name ?? null,
      productId: productDetails.id ?? null,
      productName: productDetails.name ?? null,
      calculatorResult: this.result,
    };
  }

  getResult() {
    return this.result;
  }

  reset() {
    this.result = 0;
    return this;
  }
}
