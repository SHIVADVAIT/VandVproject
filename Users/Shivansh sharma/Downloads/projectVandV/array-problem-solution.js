
function minOperationsToMakeGood(n, arr) {
    if (n === 1) return 0;
    
    let minOps = Infinity;
    
    
    const sortedArr = [...arr].sort((a, b) => a - b);
    
    for (let start = Math.max(0, sortedArr[0] - n); start <= sortedArr[n - 1] + n; start++) {
        let ops = 0;
        let valid = true;
        
        for (let i = 0; i < n; i++) {
            const target = start + i;
            if (target < 0) {
                valid = false;
                break;
            }
            ops += Math.abs(arr[i] - target);
        }
        
        if (valid && ops < minOps) {
            minOps = ops;
        }
    }
    
    return minOps;
}

function solve(input) {
    const lines = input.trim().split('\n');
    let idx = 0;
    const T = parseInt(lines[idx++]);
    const results = [];
    
    for (let t = 0; t < T; t++) {
        const N = parseInt(lines[idx++]);
        const A = lines[idx++].split(' ').map(Number);
        
        const result = minOperationsToMakeGood(N, [...A]);
        results.push(result);
    }
    
    return results.join('\n');
}

// Read input from stdin
const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
console.log(solve(input));
