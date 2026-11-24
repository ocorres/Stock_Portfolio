import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {allocateCents} from '../src/portfolio.js';
test('system: build publishes complete static assets and module imports',()=>{
 execFileSync(process.execPath,['scripts/build.mjs']);
 const html=readFileSync('dist/index.html','utf8');
 for(const match of html.matchAll(/(?:src|href)="(\/(?:src|data)\/[^"#]+|\/style.css)"/g))assert.ok(existsSync('dist'+match[1]),match[1]);
 for(const file of ['app','data','analytics','strategies','portfolio','csv']){
 const content=readFileSync(`dist/src/${file}.js`,'utf8');
 for(const match of content.matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert.ok(existsSync('dist/src/'+match[1]));
 }
 assert.ok(!existsSync('dist/tests'));assert.ok(!existsSync('dist/docs'));
 const cfg=JSON.parse(readFileSync('vercel.json','utf8'));assert.equal(cfg.outputDirectory,'dist');
});
test('unit: displayed percentages sum exactly to 100.00%',()=>{
 const basisPoints=allocateCents(10000,[.20218,.37730,.25195,.16857]);
 assert.equal(basisPoints.reduce((a,b)=>a+b),10000);
 assert.deepEqual(basisPoints,[2022,3773,2519,1686]);
});
