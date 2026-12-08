const tester = require("tester")
    , fixedOrPercent = require("../lib")
    ;

tester.describe("compute-size", test => {
    test.should("handle fixed values", () => {
        test.expect(fixedOrPercent(42)).toBe(42);
    });
    test.should("handle fixed values providing the total (not used)", () => {
        test.expect(fixedOrPercent(10, 420)).toBe(10);
    });
    test.should("handle percent values", () => {
        test.expect(fixedOrPercent("10%", 420)).toBe(42);
    });
    test.should("handle decimal and negative percent values", () => {
        test.expect(fixedOrPercent("12.5%", 200)).toBe(25);
        test.expect(fixedOrPercent("-50%", 10)).toBe(-5);
    });
    test.should("return non-percent strings unchanged", () => {
        test.expect(fixedOrPercent("42", 420)).toBe("42");
        test.expect(fixedOrPercent("abc%", 420)).toBe("abc%");
    });
});
