"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const IPNumber_1 = require("../src/IPNumber");
const IPNumber_2 = require("../src/IPNumber");
const IPRange_1 = require("../src/IPRange");
const IPRange_2 = require("../src/IPRange");
describe('IPv6CidrRange contains single IPv6', () => {
    it('should return true when IPv6 is within the range', () => {
        const ip = new IPNumber_2.IPv6('fd5e:ea3a:c90e:753f:d625:ccff:feb3:80a4');
        const range = IPRange_2.IPv6CidrRange.fromCidr('fd5e:ea00::/24');
        expect(range.contains(ip)).toBe(true);
    });
    it('should return false when IPv6 is outside the range', () => {
        const ip = new IPNumber_2.IPv6('fd5e:eb00::1');
        const range = IPRange_2.IPv6CidrRange.fromCidr('fd5e:ea00::/24');
        expect(range.contains(ip)).toBe(false);
    });
    it('should return true when IPv6 is the first address in the range', () => {
        const range = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::/32');
        const firstIp = range.getFirst();
        expect(range.contains(firstIp)).toBe(true);
    });
    it('should return true when IPv6 is the last address in the range', () => {
        const range = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::/32');
        const lastIp = range.getLast();
        expect(range.contains(lastIp)).toBe(true);
    });
    it('should return false when IPv6 is just before the range', () => {
        const range = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::/32');
        const firstIp = range.getFirst();
        if (firstIp.hasPrevious()) {
            const beforeRange = firstIp.previousIPNumber();
            expect(range.contains(beforeRange)).toBe(false);
        }
    });
    it('should return false when IPv6 is just after the range', () => {
        const range = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::/48');
        const lastIp = range.getLast();
        if (lastIp.hasNext()) {
            const afterRange = lastIp.nextIPNumber();
            expect(range.contains(afterRange)).toBe(false);
        }
    });
    it('should work with single IP range (/128)', () => {
        const singleIp = new IPNumber_2.IPv6('2001:db8::1');
        const range = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::1/128');
        expect(range.contains(singleIp)).toBe(true);
        const differentIp = new IPNumber_2.IPv6('2001:db8::2');
        expect(range.contains(differentIp)).toBe(false);
    });
});
describe('IPv4CidrRange contains single IPv4', () => {
    it('should return true when IPv4 is within the range', () => {
        const ip = new IPNumber_1.IPv4('192.168.1.100');
        const range = IPRange_1.IPv4CidrRange.fromCidr('192.168.1.0/24');
        expect(range.contains(ip)).toBe(true);
    });
    it('should return false when IPv4 is outside the range', () => {
        const ip = new IPNumber_1.IPv4('192.168.2.100');
        const range = IPRange_1.IPv4CidrRange.fromCidr('192.168.1.0/24');
        expect(range.contains(ip)).toBe(false);
    });
    it('should return true when IPv4 is the first address in the range', () => {
        const range = IPRange_1.IPv4CidrRange.fromCidr('10.0.0.0/8');
        const firstIp = range.getFirst();
        expect(range.contains(firstIp)).toBe(true);
    });
    it('should return true when IPv4 is the last address in the range', () => {
        const range = IPRange_1.IPv4CidrRange.fromCidr('10.0.0.0/8');
        const lastIp = range.getLast();
        expect(range.contains(lastIp)).toBe(true);
    });
    it('should return false when IPv4 is just before the range', () => {
        const range = IPRange_1.IPv4CidrRange.fromCidr('10.0.0.0/8');
        const firstIp = range.getFirst();
        if (firstIp.hasPrevious()) {
            const beforeRange = firstIp.previousIPNumber();
            expect(range.contains(beforeRange)).toBe(false);
        }
    });
    it('should return false when IPv4 is just after the range', () => {
        const range = IPRange_1.IPv4CidrRange.fromCidr('192.168.1.0/24');
        const lastIp = range.getLast();
        if (lastIp.hasNext()) {
            const afterRange = lastIp.nextIPNumber();
            expect(range.contains(afterRange)).toBe(false);
        }
    });
    it('should work with single IP range (/32)', () => {
        const singleIp = new IPNumber_1.IPv4('192.168.1.1');
        const range = IPRange_1.IPv4CidrRange.fromCidr('192.168.1.1/32');
        expect(range.contains(singleIp)).toBe(true);
        const differentIp = new IPNumber_1.IPv4('192.168.1.2');
        expect(range.contains(differentIp)).toBe(false);
    });
});
describe('CidrRange contains still works with ranges', () => {
    it('IPv6CidrRange should still work with range parameter', () => {
        const containerRange = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::/32');
        const subRange = IPRange_2.IPv6CidrRange.fromCidr('2001:db8::/48');
        expect(containerRange.contains(subRange)).toBe(true);
        const outsideRange = IPRange_2.IPv6CidrRange.fromCidr('2001:db9::/32');
        expect(containerRange.contains(outsideRange)).toBe(false);
    });
    it('IPv4CidrRange should still work with range parameter', () => {
        const containerRange = IPRange_1.IPv4CidrRange.fromCidr('192.168.0.0/16');
        const subRange = IPRange_1.IPv4CidrRange.fromCidr('192.168.1.0/24');
        expect(containerRange.contains(subRange)).toBe(true);
        const outsideRange = IPRange_1.IPv4CidrRange.fromCidr('10.0.0.0/16');
        expect(containerRange.contains(outsideRange)).toBe(false);
    });
});
//# sourceMappingURL=ContainsSingleIPTest.js.map