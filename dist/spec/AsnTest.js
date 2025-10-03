"use strict";
/**
 * Created by daderemi on 31/07/16.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const src_1 = require("../src");
const src_2 = require("../src");
describe('ASN', () => {
    it('should instantiate by passing number to static method', () => {
        expect(src_1.Asn.fromNumber(1234).getValue()).toEqual(1234n);
    });
    it('should instantiate by passing well string prefixed with AS to static', () => {
        expect(src_1.Asn.fromString("AS1234").getValue()).toEqual(1234n);
    });
    it('should instantiate by passing AS in asdot+ format', () => {
        expect(src_1.Asn.fromString("1.10").getValue()).toEqual(65546n);
        expect(src_1.Asn.fromString("0.65526").getValue()).toEqual(65526n);
    });
    it('should instantiate by passing a number in string to fromString', () => {
        expect(src_1.Asn.fromString("1234").getValue()).toEqual(1234n);
    });
    it('should instantiate by passing valid binary string to fromBinaryString', () => {
        let maxValue = (Math.pow(2, 32) - 1);
        let minValue = 1;
        let meanValue = (maxValue + minValue) / 2;
        expect(src_1.Asn.fromBinaryString(maxValue.toString(2)).toBinaryString()).toEqual(maxValue.toString(2));
        expect(src_1.Asn.fromBinaryString(minValue.toString(2)).toBinaryString()).toEqual(minValue.toString(2));
        expect(src_1.Asn.fromBinaryString(meanValue.toString(2)).toBinaryString()).toEqual(meanValue.toString(2));
    });
    it('should throw an exception when passed a binary string larger than valid value', () => {
        expect(() => {
            let aboveMaxValue = (Math.pow(2, 32)) + 10;
            src_1.Asn.fromBinaryString(aboveMaxValue.toString(2));
        }).toThrowError(Error, src_2.Validator.invalidAsnRangeMessage);
    });
    it('should throw an exception when passed invalid binary string', () => {
        expect(() => {
            src_1.Asn.fromBinaryString("132");
        }).toThrowError(Error, 'Binary string should contain only contiguous 1s and 0s');
        expect(() => {
            src_1.Asn.fromBinaryString("1x2");
        }).toThrowError(Error, 'Binary string should contain only contiguous 1s and 0s');
        expect(() => {
            src_1.Asn.fromBinaryString(" 10");
        }).toThrowError(Error, 'Binary string should contain only contiguous 1s and 0s');
        expect(() => {
            src_1.Asn.fromBinaryString("10 1");
        }).toThrowError(Error, 'Binary string should contain only contiguous 1s and 0s');
    });
    it('should correctly parse to string value', () => {
        expect(src_1.Asn.fromNumber(1234).toString()).toEqual("AS1234");
    });
    it('should correctly parse to asdotplus', () => {
        expect(src_1.Asn.fromNumber(65546).toASDotPlus()).toEqual("1.10");
        expect(src_1.Asn.fromNumber(65526).toASDotPlus()).toEqual("0.65526");
    });
    it('should correctly parse to asdot', () => {
        // when value is less than 65536
        expect(src_1.Asn.fromNumber(65535).toASDot()).toEqual("65535");
        // when value is exactly 65536
        expect(src_1.Asn.fromNumber(65536).toASDot()).toEqual("1.0");
        // When value is more than 65536
        expect(src_1.Asn.fromNumber(65546).toASDot()).toEqual("1.10");
    });
    it('should correctly parse to binary string', () => {
        expect(src_1.Asn.fromNumber(65546).toBinaryString()).toEqual("10000000000001010");
        expect(src_1.Asn.fromNumber(745526).toBinaryString()).toEqual("10110110000000110110");
        expect(src_1.Asn.fromNumber(1).toBinaryString()).toEqual("1");
        expect(src_1.Asn.fromNumber(2).toBinaryString()).toEqual("10");
    });
    it('should correctly parse to AS plain value', () => {
        expect(src_1.Asn.fromNumber(1234).toASPlain()).toEqual("1234");
    });
    it('should throw an exception when number greater than valid ASN range is given', () => {
        expect(() => { src_1.Asn.fromNumber(Math.pow(2, 32)); }).toThrowError(Error, src_2.Validator.invalidAsnRangeMessage);
    });
    it('should correctly tell if ASN is 16bit', () => {
        // normal case
        expect(src_1.Asn.fromNumber(1234).is16Bit()).toEqual(true);
        // edge cases
        expect(src_1.Asn.fromNumber(Math.pow(2, 16) - 1).is16Bit()).toEqual(true);
        expect(src_1.Asn.fromNumber(Math.pow(2, 16)).is16Bit()).toEqual(false);
    });
    it('should correctly tell if ASN is 32bit', () => {
        // normal case
        expect(src_1.Asn.fromNumber(1234).is32Bit()).toEqual(false);
        // edge cases
        expect(src_1.Asn.fromNumber(Math.pow(2, 32) - 1).is32Bit()).toEqual(true);
    });
    it('should correctly check equality related operations', () => {
        expect(src_1.Asn.fromNumber(1234).isLessThan(src_1.Asn.fromNumber(12345))).toEqual(true);
        expect(src_1.Asn.fromNumber(12345).isLessThan(src_1.Asn.fromNumber(1234))).toEqual(false);
        expect(src_1.Asn.fromNumber(12345).isLessThan(src_1.Asn.fromNumber(12345))).toEqual(false);
        expect(src_1.Asn.fromNumber(1234).isLessThanOrEquals(src_1.Asn.fromNumber(12345))).toEqual(true);
        expect(src_1.Asn.fromNumber(12345).isLessThanOrEquals(src_1.Asn.fromNumber(1234))).toEqual(false);
        expect(src_1.Asn.fromNumber(12345).isLessThanOrEquals(src_1.Asn.fromNumber(12345))).toEqual(true);
        expect(src_1.Asn.fromNumber(1234).isEquals(src_1.Asn.fromNumber(1234))).toEqual(true);
        expect(src_1.Asn.fromNumber(1234).isEquals(src_1.Asn.fromNumber(12345))).toEqual(false);
        expect(src_1.Asn.fromNumber(1234).isGreaterThan(src_1.Asn.fromNumber(12345))).toEqual(false);
        expect(src_1.Asn.fromNumber(12345).isGreaterThan(src_1.Asn.fromNumber(1234))).toEqual(true);
        expect(src_1.Asn.fromNumber(12345).isGreaterThan(src_1.Asn.fromNumber(12345))).toEqual(false);
        expect(src_1.Asn.fromNumber(12345).isGreaterThanOrEquals(src_1.Asn.fromNumber(1234))).toEqual(true);
        expect(src_1.Asn.fromNumber(1234).isGreaterThanOrEquals(src_1.Asn.fromNumber(12345))).toEqual(false);
        expect(src_1.Asn.fromNumber(12345).isGreaterThanOrEquals(src_1.Asn.fromNumber(12345))).toEqual(true);
    });
    it('should correctly return the next ASN value', () => {
        expect(src_1.Asn.fromNumber(1234).nextIPNumber().getValue()).toEqual(src_1.Asn.fromNumber(1235).getValue());
        expect(() => {
            src_1.Asn.fromNumber(Math.pow(2, 32) - 1).nextIPNumber();
        }).toThrowError(Error, src_2.Validator.invalidAsnRangeMessage);
    });
    it('should correctly return the previous ASN value', () => {
        expect(src_1.Asn.fromNumber(1234).previousIPNumber().getValue()).toEqual(src_1.Asn.fromNumber(1233).getValue());
        expect(() => {
            src_1.Asn.fromNumber(0).previousIPNumber();
        }).toThrowError(Error, src_2.Validator.invalidAsnRangeMessage);
    });
    it('should correctly tell if an ASN has next or previous', () => {
        // next
        expect(src_1.Asn.fromNumber(1234).hasNext()).toEqual(true);
        expect(src_1.Asn.fromNumber(Math.pow(2, 32) - 1).hasNext()).toEqual(false);
        // previous
        expect(src_1.Asn.fromNumber(1).hasPrevious()).toEqual(true);
        expect(src_1.Asn.fromNumber(0).hasPrevious()).toEqual(false);
    });
});
//# sourceMappingURL=AsnTest.js.map