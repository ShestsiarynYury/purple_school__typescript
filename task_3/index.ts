'use strict';

var makeOrdinal = require('./makeOrdinal');
var isFinite = require('./isFinite');
var isSafeNumber = require('./isSafeNumber');

var TEN = 10;
var ONE_HUNDRED = 100;
var ONE_THOUSAND = 1000;
var ONE_MILLION = 1000000;
var ONE_BILLION = 1000000000;           //         1.000.000.000 (9)
var ONE_TRILLION = 1000000000000;       //     1.000.000.000.000 (12)
var ONE_QUADRILLION = 1000000000000000; // 1.000.000.000.000.000 (15)
var MAX = 9007199254740992;             // 9.007.199.254.740.992 (15)

var LESS_THAN_TWENTY = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'
];

var TENTHS_LESS_THAN_HUNDRED = [
    'zero', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
];

/**
 * Converts an integer into words.
 * If number is decimal, the decimals will be removed.
 * @example toWords(12) => 'twelve'
 * @param {number|string} number
 * @param {boolean} [asOrdinal] - Deprecated, use toWordsOrdinal() instead!
 * @returns {string}
 */
function toWords(count:number | string, asOrdinal?:boolean) :string {
    var words;
    var num = parseInt(String(count), 10);

    if (!isFinite(num)) {
        throw new TypeError(
            'Not a finite number: ' +  count + ' (' + typeof count + ')'
        );
    }
    if (!isSafeNumber(num)) {
        throw new RangeError(
            'Input is not a safe number, it’s either too large or too small.'
        );
    }
    words = generateWords(num);
    return asOrdinal ? makeOrdinal(words) : words;
}

function generateWords(count: number, words?: string[]): string {
     let word: string = '';
     let remainder: number = 0;

    // We’re done
    if (count === 0) {
        return !words ? 'zero' : words.join(' ').replace(/,$/, '');
    }
    // First run
    if (!words) {
        words = [];
    }
    // If negative, prepend “minus”
    if (count < 0) {
        words.push('minus');
        count = Math.abs(count);
    }

    if (count < 20) {
        remainder = 0;
        word = LESS_THAN_TWENTY[count];

    } else if (count < ONE_HUNDRED) {
        remainder = count % TEN;
        word = TENTHS_LESS_THAN_HUNDRED[Math.floor(count / TEN)];
        // In case of remainder, we need to handle it here to be able to add the “-”
        if (remainder) {
            word += '-' + LESS_THAN_TWENTY[remainder];
            remainder = 0;
        }

    } else if (count < ONE_THOUSAND) {
        remainder = count % ONE_HUNDRED;
        word = generateWords(Math.floor(count / ONE_HUNDRED)) + ' hundred';

    } else if (count < ONE_MILLION) {
        remainder = count % ONE_THOUSAND;
        word = generateWords(Math.floor(count / ONE_THOUSAND)) + ' thousand,';

    } else if (count < ONE_BILLION) {
        remainder = count % ONE_MILLION;
        word = generateWords(Math.floor(count / ONE_MILLION)) + ' million,';

    } else if (count < ONE_TRILLION) {
        remainder = count % ONE_BILLION;
        word = generateWords(Math.floor(count / ONE_BILLION)) + ' billion,';

    } else if (count < ONE_QUADRILLION) {
        remainder = count % ONE_TRILLION;
        word = generateWords(Math.floor(count / ONE_TRILLION)) + ' trillion,';

    } else if (count <= MAX) {
        remainder = count % ONE_QUADRILLION;
        word = generateWords(Math.floor(count / ONE_QUADRILLION)) +
        ' quadrillion,';
    }

    words.push(word);
    return generateWords(remainder, words);
}

module.exports = toWords;