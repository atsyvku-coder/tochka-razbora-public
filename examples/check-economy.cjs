'use strict';
const assert = require('node:assert/strict');
const {marketplaceEconomy} = require('../src/main/economy.cjs');
// All values are invented for these tests.
const costs={fee:10,acquiring:2,logistics:60,packing:20,tax:5,promotion:2,returns:1,other:40};
const evaluate=(cost,inputs,quote=null)=>marketplaceEconomy(1000,cost,150,inputs,quote,null,null);
assert.equal(evaluate(null,costs).status,'unknown');
assert.equal(evaluate(250,{...costs,returns:null}).status,'unknown');
assert.equal(evaluate(250,costs).min,430);
assert.equal(evaluate(250,costs).thresholds.target,650);
assert.equal(evaluate(750,costs).status,'loss');
const range=evaluate(250,costs,{price:1000,shipping:{min:50,max:80}});
assert.equal(range.min,410);
assert.equal(range.max,440);
assert.equal(range.thresholds,null);
console.log('OK / fictional inputs only');
