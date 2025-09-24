

/**
 * Represents a product in the system.
 */
class Product {
  /**
   * Creates a new product instance with the input name, price and stock quantity=0.
   * @param {string} name - The name of the product.
   * @param {number} price - The price of the product.
   */
  constructor(name, price) {
    this.name = name;
    this.price = price;
    this.stock = 0;
  }

  /**
   * Adds stock to the product.
   * @param {number} quantity - The number of items to add to the stock.
   */
  // test this function's logic
  addStock(quantity) {
    this.stock += quantity;
  }

 

  /**
   * purchases the product with quantity and Ships it using a shipping service if stock is available.
   * @param {object} shippingService - The shipping service handling the shipment.
   * @param {function} shippingService.processShipping indicates wether the shipping process started successfully or not.
   * @returns {boolean} - Returns true if shipping is successful, false otherwise.
   */
  /* These are test cases for purchase function:
        1- check if the quantity want to purchase with is less than its stock, purchase function should return false.
        2- if not, the product stock should decrease with quantity and processShipping method should be called
          then purchase function should return true if the shipping process started successfully.
    */
  purchase(quantity, shippingService) {
    if (this.stock >= quantity) {
      this.stock -= quantity;
      return shippingService.processShipping(this.name, this.stock);
    }
    return false;
  }
}


export default Product