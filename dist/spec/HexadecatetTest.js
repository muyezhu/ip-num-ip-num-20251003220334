"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const src_1 = require("../src");
const src_2 = require("../src");
describe('Hexadecatet: ', () => {
    it('should instantiate by calling constructor', () => {
        expect(new src_2.Hexadecatet(234).getValue()).toEqual(564);
        expect(new src_2.Hexadecatet("234").getValue()).toEqual(564);
    });
    it('should instantiate by passing number or string to static method', () => {
        expect(src_2.Hexadecatet.fromNumber(234).getValue()).toEqual(564);
        expect(src_2.Hexadecatet.fromString("0234").getValue()).toEqual(564);
    });
    it('should instantiate by passing hexadecimal string to static method', () => {
        expect(src_2.Hexadecatet.fromString("FFFF").getValue()).toEqual(65535);
    });
    it('should correctly display the value as string', () => {
        expect(src_2.Hexadecatet.fromString("FFFF").toString()).toEqual('ffff');
    });
    it('should throw an exception when invalid octet number is given', () => {
        expect(() => {
            src_2.Hexadecatet.fromNumber(65536);
        }).toThrowError(Error, src_1.Validator.invalidHexadecatetMessage);
        expect(() => {
            src_2.Hexadecatet.fromNumber(-1);
        }).toThrowError(Error, src_1.Validator.invalidHexadecatetMessage);
    });
});
//# sourceMappingURL=HexadecatetTest.js.map