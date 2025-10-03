"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const src_1 = require("../src");
const src_2 = require("../src");
const src_3 = require("../src");
const src_4 = require("../src");
const src_5 = require("../src");
describe('mask test', function () {
    it('should create an instance of IPv4 mask using fromDecimalDottedString', () => {
        let iPv4Mask = src_1.IPv4Mask.fromDecimalDottedString("255.0.0.0");
        expect(iPv4Mask.toString()).toEqual("255.0.0.0");
    });
    it('should create an instance using consturctor', () => {
        let iPv4Mask = new src_1.IPv4Mask("255.0.0.0");
        expect(iPv4Mask.toString()).toEqual("255.0.0.0");
    });
    it('should create throw an exception when invalid mask string is given', () => {
        expect(() => {
            // Although given string is a valid IPv4 String, it cannot be a mask, since a mask can only
            // be a contiguous on bits (1's) followed by off bits (0's)
            new src_1.IPv4Mask("10.255.10.3");
        }).toThrowError(Error, src_2.Validator.invalidMaskMessage);
    });
    it('should return value', () => {
        let iPv4Mask = new src_1.IPv4Mask("255.0.0.0");
        expect(iPv4Mask.getValue()).toEqual(new src_3.IPv4("255.0.0.0").getValue());
    });
    it('should return octets', () => {
        let iPv4Mask = new src_1.IPv4Mask("255.0.0.0");
        expect(iPv4Mask.getOctets()).toEqual(new src_3.IPv4("255.0.0.0").getOctets());
    });
    it('should return prefix', () => {
        let iPv4Mask = new src_1.IPv4Mask("255.255.0.0");
        expect(iPv4Mask.prefix).toEqual(16);
    });
    // IPv6
    it('should create an instance of iPv6Mask using fromDecimalDottedString', () => {
        let iPv6Mask = src_4.IPv6Mask.fromHexadecatet("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
        expect(iPv6Mask.toString()).toEqual("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
    });
    it('should create an instance using constructor', () => {
        let iPv6Mask = new src_4.IPv6Mask("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
        expect(iPv6Mask.toString()).toEqual("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
    });
    it('should create an instance using constructor with compressed string notation', () => {
        let iPv6Mask = new src_4.IPv6Mask("ffff:ffff:ffff:ffff::");
        expect(iPv6Mask.toString()).toEqual("ffff:ffff:ffff:ffff:0:0:0:0");
    });
    it('should create throw an exception when invalid mask string is given', () => {
        expect(() => {
            // Although given string is a valid IPv6 String, it cannot be a mask, since a mask can only
            // be a contiguous on bits (1's) followed by off bits (0's)
            new src_4.IPv6Mask("3ffe:1900:4545:0003:0200:f8ff:fe21:67cf");
        }).toThrowError(Error, src_2.Validator.invalidMaskMessage);
    });
    it('should return value', () => {
        let iPv6Mask = new src_4.IPv6Mask("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
        expect(iPv6Mask.getValue()).toEqual(new src_5.IPv6("ffff:ffff:ffff:ffff:ffff:ffff:0:0").getValue());
    });
    it('should return getHexadecatet', () => {
        let iPv6Mask = new src_4.IPv6Mask("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
        expect(iPv6Mask.getHexadecatet()).toEqual(new src_5.IPv6("ffff:ffff:ffff:ffff:ffff:ffff:0:0").getHexadecatet());
    });
    it('should return prefix', () => {
        let iPv6Mask = new src_4.IPv6Mask("ffff:ffff:ffff:ffff:ffff:ffff:0:0");
        expect(iPv6Mask.prefix).toEqual(96);
    });
});
//# sourceMappingURL=MaskTest.js.map