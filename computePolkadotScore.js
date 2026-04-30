function computePolkadotScore(art) {
  const lines = art.split('\n');

  let lipsStartX = null;
  let lipsEndX = null;
  let pupilCharCount = 0;

  for (const line of lines) {
    // Find the lips bounds from the "( ... ® ... )" formation.
    const open = line.indexOf('(');
    const reg = line.indexOf('®');
    const close = line.lastIndexOf(')');
    if (lipsStartX === null && open !== -1 && reg !== -1 && close !== -1 && open < reg && reg < close) {
      lipsStartX = open;
      lipsEndX = close;
    }

    // Find pupil representation from the "• ; •" eye formation.
    if (pupilCharCount === 0) {
      const firstDot = line.indexOf('•');
      if (firstDot !== -1) {
        const semicolon = line.indexOf(';', firstDot + 1);
        const secondDot = semicolon === -1 ? -1 : line.indexOf('•', semicolon + 1);
        if (semicolon !== -1 && secondDot !== -1) {
          let dotCount = 0;
          for (let i = 0; i < line.length; i++) {
            if (line[i] === '•') dotCount++;
          }
          pupilCharCount = dotCount;
        }
      }
    }
  }

  let inside = 0;
  let outside = 0;
  const hasLipsRange = lipsStartX !== null && lipsEndX !== null;

  for (const line of lines) {
    for (let x = 0; x < line.length; x++) {
      if (line[x] === 'O') {
        if (hasLipsRange && x >= lipsStartX && x <= lipsEndX) {
          inside++;
        } else {
          outside++;
        }
      }
    }
  }

  return outside + inside * (pupilCharCount || 1);
}

module.exports = { computePolkadotScore };
