const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico');

(async () => {
  try {
    const svgPath = path.join(__dirname, '..', 'public', 'favicon.svg');
    const outIco = path.join(__dirname, '..', 'public', 'favicon.ico');

    if (!fs.existsSync(svgPath)) {
      console.error('Arquivo SVG não encontrado em', svgPath);
      process.exit(1);
    }

    const sizes = [16, 32, 48, 64];
    const pngBuffers = [];

    const svgBuffer = fs.readFileSync(svgPath);

    for (const size of sizes) {
      const png = await sharp(svgBuffer)
        .resize(size, size, { fit: 'contain' })
        .png()
        .toBuffer();
      pngBuffers.push(png);
    }

    const icoBuffer = await pngToIco(pngBuffers);
    fs.writeFileSync(outIco, icoBuffer);

    console.log('favicon.ico gerado em', outIco);
  } catch (err) {
    console.error('Erro ao gerar favicon.ico:', err);
    process.exit(1);
  }
})();
