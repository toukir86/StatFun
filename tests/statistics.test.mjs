import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Run the production calculator definitions without the browser event handlers.
const html = readFileSync(new URL('../statfun.html', import.meta.url), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const definitions = script.split('let active;')[0];
const canvas = {getContext: () => new Proxy({}, {get: () => () => {}}), toDataURL: () => ''};
const tools = runInNewContext(definitions + '\ntools', {
  document: {getElementById: () => canvas}
});
const run = (name, ...args) => tools.find(t => t[0] === name)[4](args);

test('28 distinct tools', () => assert.equal(new Set(tools.map(t => t[0])).size, 28));
for (const [name,,fields,,calc] of tools) {
  test(name + ' example', () => {
    const result = calc(fields.map(([,v]) => Array.isArray(v) ? v[0] : v));
    assert.ok(result.length);
    assert.doesNotMatch(result, /NaN|Infinity/);
  });
}

// Check displayed results using small hand-computable examples and boundary cases.
for (const [name, args, expected] of [
  ['Summary statistics',['1,2,3'],'Sample SD 1'],
  ['Correlation',['1,2,3','6,4,2'],'r = -1'],
  ['Z-score',[85,70,10],'z = 1.5'],
  ['Birthday paradox',[366],'Shared birthday 100%'],
  ['Dice sums',[2,7],'16.6667%'],
  ['Bayes explorer',[0.1,0.9,0.1],'P(H given E) 50%'],
  ['Binomial calculator',[3,0.5,2],'37.5%'],
  ['Poisson arrivals',[1,0],'36.7879%'],
  ['Random walk',[10,0],'Final position -10 '],
  ['Shannon entropy',['1,1,1,1'],'Entropy 2 bits'],
  ['Lorenz curve',['0,0,1,1'],'Gini coefficient 0.5'],
  ['Percentile finder',['0,10',25],'P25 = 2.5'],
  ['Moving average',['1,2,3,4',2],'1.5, 2.5, 3.5'],
  ['Wilson interval',[0,10],'0% to 27.7533%'],
  ['Cohen’s d',[10,2,10,8,2,10],'d 1 ·'],
  ['Risk comparison',[2,10,1,10],'Risk ratio 2 · Odds ratio 2.25'],
  ['Agreement lab',[40,10,10,40],'Kappa 0.6'],
  ['Benjamini–Hochberg',['0.01,0.04,0.03,0.2',0.05],'0.01 → 0.04 · Reject']
]) test(name + ' benchmark', () => assert.ok(run(name,...args).includes(expected)));

for (const [name,args,reason] of [
  ['Correlation',['1,1','2,3'],/vary/],
  ['Wilson interval',[11,10],/whole number/],
  ['Binomial calculator',[10,1.1,4],/probabilities/],
  ['Z-score',[0,1,0],/positive/]
]) test(name + ' invalid input', () => assert.throws(() => run(name,...args), reason));
