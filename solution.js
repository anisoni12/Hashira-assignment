// Parse arbitrary base number string into BigInt
function parseBaseValueBigInt(value, base) {
    const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
    base = parseInt(base);
    let result = 0n;
    value = value.toLowerCase();
    for (let ch of value) {
        let digit = BigInt(digits.indexOf(ch));
        if (digit < 0n || digit >= BigInt(base)) {
            throw new Error(`Invalid digit '${ch}' for base ${base}`);
        }
        result = result * BigInt(base) + digit;
    }
    return result;
}

// GCD function for BigInt
function gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
        [a, b] = [b, a % b];
    }
    return a;
}

// Fraction class to handle exact arithmetic
class Fraction {
    constructor(num, den = 1n) {
        num = BigInt(num);
        den = BigInt(den);
        
        if (den === 0n) throw new Error("Division by zero");
        if (den < 0n) {
            num = -num;
            den = -den;
        }
        
        const g = gcd(num, den);
        this.num = num / g;
        this.den = den / g;
    }
    
    add(other) {
        return new Fraction(
            this.num * other.den + other.num * this.den,
            this.den * other.den
        );
    }
    
    multiply(other) {
        return new Fraction(this.num * other.num, this.den * other.den);
    }
    
    toString() {
        return this.den === 1n ? this.num.toString() : `${this.num}/${this.den}`;
    }
    
    toBigInt() {
        if (this.den !== 1n) {
            throw new Error(`Cannot convert fraction ${this} to integer`);
        }
        return this.num;
    }
}

// Lagrange interpolation using exact fraction arithmetic
function lagrangeInterpolationFraction(points, x) {
    let result = new Fraction(0n);
    const n = points.length;
    x = BigInt(x);
    
    for (let i = 0; i < n; i++) {
        let term = new Fraction(points[i].y);
        
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                let numerator = x - BigInt(points[j].x);
                let denominator = BigInt(points[i].x) - BigInt(points[j].x);
                
                let factor = new Fraction(numerator, denominator);
                term = term.multiply(factor);
            }
        }
        
        result = result.add(term);
    }
    
    return result;
}

// Main function to find secret (constant term)
function findSecret(jsonInput) {
    const data = JSON.parse(jsonInput);
    const k = data.keys.k;
    
    const points = [];
    for (let key in data) {
        if (key !== 'keys') {
            const x = parseInt(key);
            const base = data[key].base;
            const value = data[key].value;
            const y = parseBaseValueBigInt(value, base);
            
            points.push({ x, y });
        }
    }
    
    // Sort by x-coordinate and take first k points
    points.sort((a, b) => a.x - b.x);
    const selectedPoints = points.slice(0, k);
    
    const secretFraction = lagrangeInterpolationFraction(selectedPoints, 0);
    const secret = secretFraction.toBigInt();
    return secret.toString();
}

// Test cases
const testCase1 = `{
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    },
    "3": {
        "base": "10",
        "value": "12"
    },
    "6": {
        "base": "4",
        "value": "213"
    }
}`;

const testCase2 = `{
    "keys": {
        "n": 10,
        "k": 7
    },
    "1": {
        "base": "6",
        "value": "13444211440455345511"
    },
    "2": {
        "base": "15",
        "value": "aed7015a346d635"
    },
    "3": {
        "base": "15",
        "value": "6aeeb69631c227c"
    },
    "4": {
        "base": "16",
        "value": "e1b5e05623d881f"
    },
    "5": {
        "base": "8",
        "value": "316034514573652620673"
    },
    "6": {
        "base": "3",
        "value": "2122212201122002221120200210011020220200"
    },
    "7": {
        "base": "3",
        "value": "20120221122211000100210021102001201112121"
    },
    "8": {
        "base": "6",
        "value": "20220554335330240002224253"
    },
    "9": {
        "base": "12",
        "value": "45153788322a1255483"
    },
    "10": {
        "base": "7",
        "value": "1101613130313526312514143"
    }
}`;

console.log("Test Case 1 Secret:", findSecret(testCase1));
console.log("Test Case 2 Secret:", findSecret(testCase2));

// For reading from file (if needed):
// const fs = require('fs');
// const jsonData = fs.readFileSync('input.json', 'utf8');
// console.log(findSecret(jsonData));
