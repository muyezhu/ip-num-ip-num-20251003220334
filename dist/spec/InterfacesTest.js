"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const src_1 = require("../src");
const src_2 = require("../src");
const src_3 = require("../src");
const src_4 = require("../src");
const src_5 = require("../src");
describe('Interface : ', () => {
    describe('IPNumber', () => {
        it('should correctly encapsulate ASN, IPv4 and IPv6', () => {
            let ipNumbers = [];
            ipNumbers.push(new src_3.Asn("200"));
            ipNumbers.push(new src_2.IPv4("133.245.233.255"));
            ipNumbers.push(new src_4.IPv6("2001:800:0:0:0:0:0:2002"));
            expect(ipNumbers.some(ipNumber => { return ipNumber.toString() === "AS200"; })).toBe(true);
            expect(ipNumbers.some(ipNumber => { return ipNumber.toString() === "133.245.233.255"; })).toBe(true);
            expect(ipNumbers.some(ipNumber => { return ipNumber.toString() === "2001:800:0:0:0:0:0:2002"; })).toBe(true);
        });
    });
    describe('IPRange', () => {
        it('should correctly encapsulate IPv4CidrRange and IPv6CidrRange', () => {
            let ipRanges = [];
            ipRanges.push(src_1.IPv4CidrRange.fromCidr("192.198.0.0/24"));
            ipRanges.push(src_5.IPv6CidrRange.fromCidr("2001:db8::/33"));
            expect(ipRanges.some(ipRange => { return ipRange.toCidrString() === "192.198.0.0/24"; })).toBe(true);
            expect(ipRanges.some(ipRange => {
                return ipRange.toCidrString() === "2001:db8:0:0:0:0:0:0/33";
            })).toBe(true);
        });
    });
});
//# sourceMappingURL=InterfacesTest.js.map