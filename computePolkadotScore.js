function computePolkadotScore(art) {
  const lines = art.split('\n');

  // Lips: the ( ... ® ... ) mouth formation — start char ( and end char )
  // are guaranteed not to be ', `, ,, or -
  let lipsStartX = -1;
  let lipsEndX = -1;

  for (const line of lines) {
    const open = line.indexOf('(');
    const close = line.lastIndexOf(')');
    const reg = line.indexOf('®');
    if (open !== -1 && reg !== -1 && close !== -1 && open < reg && reg < close) {
      lipsStartX = open;
      lipsEndX = close;
      break;
    }
  }

  // Pupils: the • ; • eye formation — no ', `, ,, or - in the pupils themselves
  let pupilCharCount = 0;

  for (const line of lines) {
    if (/•\s+;\s+•/.test(line)) {
      pupilCharCount = (line.match(/•/g) || []).length;
      break;
    }
  }

  // Count polkadots (uppercase O) by lips x-range
  let inside = 0;
  let outside = 0;

  for (const line of lines) {
    for (let x = 0; x < line.length; x++) {
      if (line[x] === 'O') {
        if (x >= lipsStartX && x <= lipsEndX) {
          inside++;
        } else {
          outside++;
        }
      }
    }
  }

  return outside + inside * pupilCharCount;
}

module.exports = { computePolkadotScore };
