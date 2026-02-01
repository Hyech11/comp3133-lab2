const { expect } = require("chai");
const calc = require("../calculator");

describe("Calculator Test", function () {

    // ADD
    it("PASS: add(5, 2) should be 7", function () {
        const result = calc.add(5, 2);
        console.log("PASS expected: add(5,2)=7, got:", result);
        expect(result).to.equal(7);
    });

    it("FAIL: add(5, 2) should be 8 (intentional fail)", function () {
        const result = calc.add(5, 2);
        console.log("FAIL expected: add(5,2)=8, got:", result);
        expect(result).to.equal(8); // 일부러 틀리게 해서 FAIL
    });

    // SUB
    it("PASS: sub(5, 2) should be 3", function () {
        const result = calc.sub(5, 2);
        console.log("PASS expected: sub(5,2)=3, got:", result);
        expect(result).to.equal(3);
    });

    it("FAIL: sub(5, 2) should be 5 (intentional fail)", function () {
        const result = calc.sub(5, 2);
        console.log("FAIL expected: sub(5,2)=5, got:", result);
        expect(result).to.equal(5);
    });

    // MUL
    it("PASS: mul(5, 2) should be 10", function () {
        const result = calc.mul(5, 2);
        console.log("PASS expected: mul(5,2)=10, got:", result);
        expect(result).to.equal(10);
    });

    it("FAIL: mul(5, 2) should be 12 (intentional fail)", function () {
        const result = calc.mul(5, 2);
        console.log("FAIL expected: mul(5,2)=12, got:", result);
        expect(result).to.equal(12);
    });

    // DIV
    it("PASS: div(10, 2) should be 5", function () {
        const result = calc.div(10, 2);
        console.log("PASS expected: div(10,2)=5, got:", result);
        expect(result).to.equal(5);
    });

    it("FAIL: div(10, 2) should be 2 (intentional fail)", function () {
        const result = calc.div(10, 2);
        console.log("FAIL expected: div(10,2)=2, got:", result);
        expect(result).to.equal(2);
    });

});
