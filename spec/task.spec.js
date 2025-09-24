import { random } from "../task1.js";

describe("random function", function () {

  it("returns a number", function () {
    let result = random(1, 10);
    expect(typeof result).toBe("number");
  });

  it("returns a number between 5 and 7", function () {
    let result = random(5, 7);    
    expect(result).toBeGreaterThanOrEqual(5); 
    expect(result).toBeLessThanOrEqual(7);
  });

  it("returns NaN if only one number is given", function () {
    let result = random(3);
    expect(result).toBeNaN();
  });

});

