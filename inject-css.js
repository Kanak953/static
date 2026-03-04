const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'trappedmc.com');
const cssTag = '\n<link rel="stylesheet" href="/custom-hover.css">\n';

function injectCSS(dir) {
    fs.readdirSync(dir).forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            injectCSS(fullPath);
        } else if (fullPath.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            // Check if already injected
            if (!content.includes('custom-hover.css')) {
                // Insert right before </head>
                content = content.replace('</head>', `${cssTag}</head>`);
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Injected CSS into ${fullPath}`);
            }
        }
    });
}

injectCSS(directoryPath);
console.log('Injection complete.');
