#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// iOS Info.plist font configuration
const iosInfoPlistPath = path.join(__dirname, '../ios/LoginAuthApp/Info.plist');

const fontNames = [
  'AntDesign.ttf',
  'Entypo.ttf',
  'EvilIcons.ttf',
  'Feather.ttf',
  'FontAwesome.ttf',
  'FontAwesome5_Brands.ttf',
  'FontAwesome5_Regular.ttf',
  'FontAwesome5_Solid.ttf',
  'Fontisto.ttf',
  'Foundation.ttf',
  'Ionicons.ttf',
  'MaterialIcons.ttf',
  'MaterialCommunityIcons.ttf',
  'SimpleLineIcons.ttf',
  'Octicons.ttf',
  'Zocial.ttf'
];

function updateInfoPlist() {
  try {
    if (!fs.existsSync(iosInfoPlistPath)) {
      console.log('Info.plist not found. Please run this after iOS project is properly set up.');
      return;
    }

    let infoPlist = fs.readFileSync(iosInfoPlistPath, 'utf8');
    
    // Check if UIAppFonts already exists
    if (infoPlist.includes('<key>UIAppFonts</key>')) {
      console.log('UIAppFonts already exists in Info.plist');
      return;
    }

    // Add UIAppFonts array before closing </dict>
    const fontArray = fontNames.map(font => `\t\t<string>${font}</string>`).join('\n');
    const uiAppFonts = `\t<key>UIAppFonts</key>\n\t<array>\n${fontArray}\n\t</array>\n</dict>`;
    
    infoPlist = infoPlist.replace('</dict>\n</plist>', uiAppFonts + '\n</plist>');
    
    fs.writeFileSync(iosInfoPlistPath, infoPlist);
    console.log('✅ iOS Info.plist updated with font configuration');
  } catch (error) {
    console.error('❌ Error updating Info.plist:', error.message);
  }
}

function copyFontsToIOS() {
  const sourceDir = path.join(__dirname, '../node_modules/react-native-vector-icons/Fonts');
  const targetDir = path.join(__dirname, '../ios/LoginAuthApp');
  
  try {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    fontNames.forEach(font => {
      const sourcePath = path.join(sourceDir, font);
      const targetPath = path.join(targetDir, font);
      
      if (fs.existsSync(sourcePath)) {
        fs.copyFileSync(sourcePath, targetPath);
        console.log(`✅ Copied ${font} to iOS project`);
      }
    });
  } catch (error) {
    console.error('❌ Error copying fonts to iOS:', error.message);
  }
}

console.log('🚀 Setting up react-native-vector-icons...');
console.log('📱 Configuring iOS...');
copyFontsToIOS();
updateInfoPlist();
console.log('✅ Setup complete! Please run "cd ios && pod install" to finish iOS setup.');
console.log('✅ Android setup is already complete.');