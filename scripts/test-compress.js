const { spawnSync } = require('child_process');
const ffmpeg = require('ffmpeg-static');
const fs = require('fs');
const path = require('path');

const inFile = 'public/testimonial/6.mov';
const outFile = 'public/testimonial/6_test.mp4';

const beforeSize = fs.statSync(inFile).size;
console.log(`Original: ${(beforeSize / (1024*1024)).toFixed(2)} MB`);

const args = [
  '-y',
  '-i', inFile,
  '-c:v', 'libx264',
  '-crf', '26',
  '-preset', 'veryfast',
  '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2',
  '-c:a', 'aac',
  '-b:a', '128k',
  '-movflags', '+faststart',
  outFile
];

const res = spawnSync(ffmpeg, args, { stdio: 'inherit' });
if (res.status === 0 && fs.existsSync(outFile)) {
  const afterSize = fs.statSync(outFile).size;
  console.log(`Compressed: ${(afterSize / (1024*1024)).toFixed(2)} MB`);
  console.log(`Reduction: ${((1 - afterSize / beforeSize) * 100).toFixed(1)}%`);
  fs.unlinkSync(outFile);
} else {
  console.error('Compression failed:', res.error);
}

