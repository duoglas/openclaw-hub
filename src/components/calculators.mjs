// This self-contained module is inlined on the calculator page and tested in Node.
export function calculate(id, values) {
  if (!values.every(v => Number.isFinite(v) && v >= 0)) throw new RangeError('Invalid number');
  if (id === 'cost') {
    const [requests, input, output, inPrice, outPrice, hit, fixed, lookup] = values;
    const base = requests * (input * inPrice + output * outPrice) / 1e6;
    const overhead = fixed + requests * lookup / 1000;
    const total = base * (1 - hit / 100) + overhead;
    return [total, base, base * hit / 100 - overhead];
  }
  if (id === 'memory') {
    const [billions, bits, layers, kvHeads, headDim, tokens, sequences, bytes, reserve] = values;
    const weights = billions * 1e9 * bits / 8 / 2**30;
    const kv = 2 * layers * kvHeads * headDim * tokens * sequences * bytes / 2**30;
    return [weights + kv + reserve, weights, kv];
  }
  if (id !== 'paired') throw new RangeError('Unknown calculator');
  const [both, lost, gained, neither] = values;
  const n = lost + gained, total = both + n + neither;
  if (!total || !values.every(Number.isSafeInteger) || n > 2000) throw new RangeError('Invalid pairs');
  // Accumulate the smaller binomial tail exactly, then round the doubled tail to 8 places.
  let term = 1n, sum = 1n;
  for (let k = 1; k <= Math.min(lost, gained); k++) {
    term = term * BigInt(n - k + 1) / BigInt(k);
    sum += term;
  }
  const denom = 1n << BigInt(n);
  const p = Math.min(1, Number((2n * sum * 100000000n + denom / 2n) / denom) / 1e8);
  return [100 * (gained - lost) / total, p, total];
}

if (typeof document !== 'undefined') {
  for (const panel of document.querySelectorAll('[data-calculator]')) {
    const fields = [...panel.querySelectorAll('input')];
    const outputs = [...panel.querySelectorAll('output')];
    const warning = panel.querySelector('[data-error]');
    function update() {
      const id = panel.dataset.calculator;
      const valid = fields.every(field => field.validity.valid && Number.isFinite(field.valueAsNumber));
      let results;
      if (valid) {
        try { results = calculate(id, fields.map(field => field.valueAsNumber)); }
        catch (error) { if (!(error instanceof RangeError)) throw error; }
      }
      warning.hidden = Boolean(results);
      outputs.forEach((out, i) => {
        if (!results) { out.textContent = '—'; return; }
        const v = results[i];
        if (id === 'paired' && i === 1) {
          out.textContent = v < 0.00001 ? '< 0.00001' : String(v);
        } else {
          out.textContent = v !== 0 && Math.abs(v) < 0.0001 ? v.toExponential(2) : v.toLocaleString('en-US', {maximumFractionDigits:4});
        }
      });
    }
    panel.addEventListener('input', update);
    panel.querySelector('button').addEventListener('click', () => {
      fields.forEach(field => { field.value = field.defaultValue; });
      update();
    });
    update();
  }
}
