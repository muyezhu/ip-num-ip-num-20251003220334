"use strict";
/**
 * Created by daderemi on 07/11/16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const src_1 = require("../src");
const src_2 = require("../src");
describe('Octet', () => {
    it('should instantiate by calling constructor', () => {
        expect(new src_1.Octet(234).getValue()).toEqual(234);
        expect(new src_1.Octet("234").getValue()).toEqual(234);
    });
    it('should instantiate by passing number or string to static method', () => {
        expect(src_1.Octet.fromNumber(234).getValue()).toEqual(234);
        expect(src_1.Octet.fromString("234").getValue()).toEqual(234);
    });
    it('should throw an exception when invalid octet number is given', () => {
        expect(() => {
            src_1.Octet.fromNumber(256);
        }).toThrowError(Error, src_2.Validator.invalidOctetRangeMessage);
        expect(() => {
            src_1.Octet.fromNumber(-1);
        }).toThrowError(Error, src_2.Validator.invalidOctetRangeMessage);
    });
});
//# sourceMappingURL=OctetTest.js.map