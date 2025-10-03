import {leftPadWithZeroBit} from "./BinaryUtils";
import {Validator} from "./Validator";


let extractPrefix = (ipv6String: string): string => {
    return ipv6String.includes("/") ? `/${ipv6String.split("/")[1]}` : ""
}

/**
 * Expands an IPv6 number in abbreviated format into its full form
 *
 * {@see https://en.wikipedia.org/wiki/IPv6_address#Representation} for more on the representation of IPv6 addresses
 *
 * @param {string} ipv6String the abbreviated IPv6 address to expand
 * @returns {string} the expanded IPv6 address
 */
export let expandIPv6Number = (ipv6String:string):string => {
    let expandWithZero = (hexadecimalArray: string[]): string => {
        let paddedArray = hexadecimalArray.map((hexadecimal) => {
            return leftPadWithZeroBit(hexadecimal, 4);
        });

        return paddedArray.join(":")
    };

    let expandDoubleColon = (gapCount: number): string => {
        let pads = [];
        for (let count=0; count<gapCount; count++) {
            pads.push("0000");
        }
        return pads.join(":");
    };

    if (/(:){3,}/.test(ipv6String)) throw "given IPv6 contains consecutive : more than two";

    const prefix = extractPrefix(ipv6String);

    if (ipv6String.includes("/")) {
        ipv6String = ipv6String.split("/")[0]
    }

    let isValid = Validator.IPV6_PATTERN.test(ipv6String);
    if (!isValid) {
        throw Error(Validator.invalidIPv6PatternMessage)
    }

    if (ipv6String.includes("::")) {
        let split = ipv6String.split("::");
        let leftPortion = split[0];
        let rightPortion = split[1];

        let leftPortionSplit = leftPortion.split(":").filter(hexadecimal => {return hexadecimal !== ""});
        let rightPortionSplit = rightPortion.split(":").filter(hexadecimal => {return hexadecimal !== ""});
        let doublePortion = expandDoubleColon(8 - (leftPortionSplit.length + rightPortionSplit.length));


        let leftString = expandWithZero(leftPortionSplit);
        if (leftString !== "") {
            leftString += ":";
        }


        let rightString = expandWithZero(rightPortionSplit);
        if (rightString !== "") {
            rightString = ":"+rightString;
        }

        return `${leftString}${doublePortion}${rightString}${prefix}`;

    } else {
        return `${expandWithZero(ipv6String.split(":"))}${prefix}`;
    }
};


/**
 * Collapses an IPv6 number in full format into its abbreviated form
 *
 * {@see https://en.wikipedia.org/wiki/IPv6_address#Representation} for more on the representation of IPv6 addresses
 *
 * @param {string} ipv6String the full form IPv6 number to collapse
 * @returns {string} the collapsed IPv6 number
 */
export let collapseIPv6Number = (ipv6String:string):string => {
    const prefix = extractPrefix(ipv6String);
    if (ipv6String.includes("/")) {
        ipv6String = ipv6String.split("/")[0]
    }

    // By expanding, we get a uniform 8-part string, which is easier to work with.
    // It also validates the string.
    const expandedIPv6 = expandIPv6Number(ipv6String);
    const hexadecimals = expandedIPv6.split(":");

    let bestSequenceStart = -1;
    let bestSequenceLength = 0;
    let currentSequenceStart = -1;
    let currentSequenceLength = 0;

    for (let i = 0; i < hexadecimals.length; i++) {
        if (hexadecimals[i] === "0000") {
            if (currentSequenceStart === -1) {
                currentSequenceStart = i;
            }
            currentSequenceLength++;
        } else {
            if (currentSequenceLength > bestSequenceLength) {
                bestSequenceStart = currentSequenceStart;
                bestSequenceLength = currentSequenceLength;
            }
            currentSequenceStart = -1;
            currentSequenceLength = 0;
        }
    }

    if (currentSequenceLength > bestSequenceLength) {
        bestSequenceStart = currentSequenceStart;
        bestSequenceLength = currentSequenceLength;
    }

    if (bestSequenceLength <= 1) {
        // No compression possible or needed, just strip leading zeros
        return hexadecimals.map(h => h.replace(/^0+/, '') || '0').join(':') + prefix;
    }

    const hexadecimalsWithoutLeadingZeros = hexadecimals.map(h => h.replace(/^0+/, '') || '0');

    const part1 = hexadecimalsWithoutLeadingZeros.slice(0, bestSequenceStart);
    const part2 = hexadecimalsWithoutLeadingZeros.slice(bestSequenceStart + bestSequenceLength);

    let collapsedString = part1.join(':');
    if (part1.length > 0 && part2.length > 0) {
        collapsedString += '::' + part2.join(':');
    } else if (part1.length > 0) {
        collapsedString += '::';
    } else if (part2.length > 0) {
        collapsedString = '::' + part2.join(':');
    } else {
        collapsedString = '::';
    }

    return collapsedString + prefix;
};
