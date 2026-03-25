import fs from 'fs';
import path from 'path';

function walk(dir) {
    fs.readdirSync(dir).forEach(f => {
        let p = path.join(dir, f);
        if (fs.statSync(p).isDirectory()) {
            walk(p);
        } else if (p.endsWith('.jsx') || p.endsWith('.js')) {
            let c = fs.readFileSync(p, 'utf8');
            let nc = c.replace(/(bg|text|from|to|via|border|ring|shadow)-blue-(50|100|200|300|400|500|600|700|800|900)/g, '$1-primary-$2')
                      .replace(/shadow-blue-500\/([0-9]+)/g, 'shadow-primary-500/$1');
            if (c !== nc) {
                fs.writeFileSync(p, nc);
                console.log('Updated ' + p);
            }
        }
    });
}
walk('./src/components');
console.log('Done replacement');
