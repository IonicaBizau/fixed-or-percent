"use strict";

const PERCENT_REGEX = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*%\s*$/;

/**
 * fixedOrPercent
 * Gets the fixed or percent value.
 *
 * @name fixedOrPercent
 * @function
 * @param {String|Number} input The fixed or percent value (e.g. `42`, `"42%"`).
 * @param {Number} total The total value (used when having a percent value).
 * @return {Number} The fixed or percent value.
 */
module.exports = function fixedOrPercent(input, total) {
    if (typeof input === "string" && PERCENT_REGEX.test(input)) {
        return total * parseFloat(input.replace(/\s/g, "")) / 100;
    }
    return input;
};
