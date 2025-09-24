import Product from "./../task2.js"

describe("Product class:", () => {
  let product;

  beforeEach(() => {
    product = new Product("Laptop", 1000);
  });

  describe("addStock function", () => {
    it("should increase stock by the given quantity", () => {
      expect(product.stock).toBe(0);
      product.addStock(5);
      expect(product.stock).toBe(5);
    });
  });

  describe("purchase function", () => {
    it("should return false if quantity > stock", () => {
      const fakeShipping = jasmine.createSpyObj("shippingService", ["processShipping"]);
      const result = product.purchase(2, fakeShipping);

      expect(result).toBeFalse();
      expect(fakeShipping.processShipping).not.toHaveBeenCalled();
      expect(product.stock).toBe(0);
    });

    it("should decrease stock and call shippingService if enough stock", () => {
      product.addStock(10);
      const fakeShipping = jasmine.createSpyObj("shippingService", ["processShipping"]);
      fakeShipping.processShipping.and.returnValue(true);

      const result = product.purchase(4, fakeShipping);

      expect(product.stock).toBe(6); 
      expect(fakeShipping.processShipping).toHaveBeenCalledOnceWith("Laptop", 6);
      expect(result).toBeTrue();
    });

  });
});
