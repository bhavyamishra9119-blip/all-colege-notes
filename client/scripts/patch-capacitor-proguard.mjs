import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const capDir = path.resolve(__dirname, '..', 'node_modules', '@capacitor');

if (fs.existsSync(capDir)) {
  for (const pkg of fs.readdirSync(capDir)) {
    const gradlePath = path.join(capDir, pkg, 'android', 'build.gradle');
    if (!fs.existsSync(gradlePath)) continue;
    const raw = fs.readFileSync(gradlePath, 'utf8');
    if (raw.includes("getDefaultProguardFile('proguard-android.txt')")) {
      fs.writeFileSync(
        gradlePath,
        raw.replace(/getDefaultProguardFile\('proguard-android\.txt'\)/g, "getDefaultProguardFile('proguard-android-optimize.txt')"),
        'utf8'
      );
      console.log(`Patched AGP 9 proguard in @capacitor/${pkg}`);
    }
  }
}
