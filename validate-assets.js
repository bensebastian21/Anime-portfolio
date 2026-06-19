const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

const registries = [
  'world-registry.ts',
  'cloud-registry.ts',
  'bird-registry.ts',
  'particle-registry.ts',
  'grass-registry.ts',
  'fog-registry.ts',
  'bat-registry.ts',
];

let allValid = true;
let totalPaths = 0;

for (const registry of registries) {
  const filePath = path.join(__dirname, 'src', 'lib', registry);
  if (!fs.existsSync(filePath)) {
    console.error(`Registry not found: ${registry}`);
    continue;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  // Simple regex to find paths starting with /images/
  const regex = /"(\/images\/[^"]+)"/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    totalPaths++;
    const assetPath = match[1];
    const absoluteAssetPath = path.join(publicDir, assetPath.replace(/^\//, ''));
    
    if (!fs.existsSync(absoluteAssetPath)) {
      console.error(`❌ MISSING: ${assetPath} (in ${registry})`);
      allValid = false;
    } else {
      console.log(`✓ VALID: ${assetPath}`);
    }
  }
}

console.log('\n=================================================');
if (allValid) {
  console.log(`✅ SUCCESS! All ${totalPaths} asset paths exist in the public directory.`);
} else {
  console.log('❌ FAILED! Some assets are missing.');
}
