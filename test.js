#!/usr/bin/env node
'use strict';
// Pure-Node source-inspection tests. No external deps required.
// Run: node test.js
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');

let pass = 0, fail = 0;
function test(desc, cond) {
  if (cond) { console.log('  ✓', desc); pass++; }
  else { console.error('  ✗', desc); fail++; }
}
function fnBody(name) {
  const start = src.indexOf('function ' + name);
  if (start < 0) return '';
  const after = src.indexOf('function ', start + name.length + 10);
  return src.slice(start, after > start ? after : start + 4000);
}

console.log('\n=== KMN Membership Web Demo Tests ===\n');

// 1. Website nav has all required menu items
console.log('1. Website nav menu items');
const navFn = fnBody('wsNav');
test('HOME in nav', navFn.includes('HOME'));
test('BUNGALOWS in nav', navFn.includes('BUNGALOWS'));
test('ISLAND LIFE in nav', navFn.includes('ISLAND LIFE'));
test('ACTIVITIES in nav', navFn.includes('ACTIVITIES'));
test('CONTACT in nav', navFn.includes('CONTACT'));
test('BOOK NOW button', navFn.includes('BOOK NOW'));
test('TH|ไทย language switch', navFn.includes('TH') && navFn.includes('ไทย'));

// 2. Hero perk labels (exactly three, in wsHeroGuest)
console.log('\n2. Three perk labels in wsHeroGuest');
const heroGuest = fnBody('wsHeroGuest');
test('EARN FREE NIGHTS', heroGuest.includes('EARN FREE NIGHTS'));
test('MEMBER RATES', heroGuest.includes('MEMBER RATES'));
test('EXCLUSIVE PERKS', heroGuest.includes('EXCLUSIVE PERKS'));

// 3. Exactly one hero primary button "Sign In or Join the tribe" (in wsHeroGuest only)
console.log('\n3. Single hero CTA button');
const tribeCount = (heroGuest.match(/Sign In or Join the tribe/g) || []).length;
test('"Sign In or Join the tribe" appears exactly once in wsHeroGuest', tribeCount === 1);
test('Button uses data-act="wgosignin"', heroGuest.includes('data-act="wgosignin"'));

// 4. Logged-in member hero does NOT show BECOME AN ISLANDER; shows pts + progress
console.log('\n4. Logged-in member hero');
const heroMember = fnBody('wsHeroMember');
test('wsHeroMember exists', heroMember.length > 0);
test('BECOME AN ISLANDER absent from wsHeroMember', !heroMember.includes('BECOME AN ISLANDER'));
test('Points number rendered (ws-pts-num)', heroMember.includes('ws-pts-num'));
test('Tier progress bar rendered (ws-tier-bar)', heroMember.includes('ws-tier-bar') || src.includes('wsTierBar'));
test('wsTierBar references tiers 3,5,7,10', (function(){
  const tf = fnBody('wsTierBar'); return tf.includes('3') && tf.includes('5') && tf.includes('7') && tf.includes('10');
})());

// 5. Website signup form: name, email, password only; no companion chips
console.log('\n5. Website signup form fields');
const signupFn = fnBody('scrWebSignup');
test('wfname field', signupFn.includes('wfname'));
test('wfemail field', signupFn.includes('wfemail'));
test('wfpassword field', signupFn.includes('wfpassword'));
test('No confirm-password field', !signupFn.includes('confirm') && !signupFn.includes('wfconfirm'));
test('No มาคนเดียว chip', !signupFn.includes('มาคนเดียว'));
test('No คู่รัก chip', !signupFn.includes('คู่รัก'));
test('No ครอบครัวมีเด็ก chip', !signupFn.includes('ครอบครัวมีเด็ก'));
test('No กลุ่มเพื่อน chip', !signupFn.includes('กลุ่มเพื่อน'));
test('Optional family status field (wffamily)', signupFn.includes('wffamily'));

// 6. Password rule text present before typing; show-password toggle; no confirm-password
console.log('\n6. Password UX');
test('Password rule text "อย่างน้อย 8 ตัวอักษร" in signup', signupFn.includes('อย่างน้อย 8 ตัวอักษร'));
test('Password rule text visible in wsPwField helper (before input)', fnBody('wsPwField').includes('help'));
test('Show-password toggle (wtogpw) in wsPwField helper', fnBody('wsPwField').includes('wtogpw'));
test('Eye icon used for toggle', signupFn.includes('IC.eye') || src.includes('IC.eyeOff'));
test('No confirm-password anywhere in signup', !signupFn.includes('confirm'));

// 7. Forgot-password message is exactly the required Thai string
console.log('\n7. Forgot-password exact message');
const forgotMsg = 'ถ้าอีเมลนี้มีบัญชีอยู่ เราส่งลิงก์ตั้งรหัสใหม่ไปแล้ว';
test('Exact forgot-password message present', src.includes(forgotMsg));
test('Message is in scrWebForgotSent function', fnBody('scrWebForgotSent').includes(forgotMsg));

// 8. LINE/email merge prompt exact Thai string
console.log('\n8. LINE/email merge prompt');
const mergeMsg = 'พบบัญชีที่ใช้อีเมลนี้อยู่แล้ว ใส่รหัสผ่านเพื่อเชื่อมกับ LINE';
test('Exact merge prompt present', src.includes(mergeMsg));
test('Message is in scrWebMerge function', fnBody('scrWebMerge').includes(mergeMsg));

// 9. Companion chip labels gone from LINE signup (scrJoin)
console.log('\n9. Companion chips absent from LINE signup (scrJoin)');
const joinFn = fnBody('scrJoin');
test('scrJoin exists', joinFn.length > 0);
test('มาคนเดียว absent from scrJoin', !joinFn.includes('มาคนเดียว'));
test('คู่รัก absent from scrJoin', !joinFn.includes('คู่รัก'));
test('ครอบครัวมีเด็ก absent from scrJoin', !joinFn.includes('ครอบครัวมีเด็ก'));
test('กลุ่มเพื่อน absent from scrJoin', !joinFn.includes('กลุ่มเพื่อน'));
test('มากับใครบ่อยที่สุด label absent from scrJoin', !joinFn.includes('มากับใครบ่อยที่สุด'));

// 9b. Optional disclose block restored in scrJoin
console.log('\n9b. Optional disclose block in LINE signup (scrJoin)');
test('Optional disclose button present (data-act="opt")', joinFn.includes('data-act="opt"'));
test('Disclose hint mentions ที่อยู่', joinFn.includes('ที่อยู่'));
test('Disclose hint mentions สถานะครอบครัว', joinFn.includes('สถานะครอบครัว'));
test('Disclose hint mentions ความสนใจ', joinFn.includes('ความสนใจ'));
test('addr field present', joinFn.includes("'addr'") || joinFn.includes('"addr"') || joinFn.includes("f-addr") || joinFn.includes("data-f=\"addr\""));
test('Interest chip ดำน้ำตื้น present', joinFn.includes('ดำน้ำตื้น'));
test('Interest chip พายคายัค present', joinFn.includes('พายคายัค'));
test('Interest chip อาหารทะเล present', joinFn.includes('อาหารทะเล'));
test('Interest chip พักผ่อนเงียบๆ present', joinFn.includes('พักผ่อนเงียบๆ'));
test('Family status option โสด present', joinFn.includes('โสด'));
test('Family status option คู่ present', joinFn.includes('คู่'));
test('Family status option มีลูก present', joinFn.includes('มีลูก'));
test('Family status uses plain options (not คู่รัก/ครอบครัวมีเด็ก)', !joinFn.includes('คู่รัก') && !joinFn.includes('ครอบครัวมีเด็ก'));

// 10. LINE booking function (scrBook) intact — not restyled
console.log('\n10. LINE booking function (scrBook) intact');
const bookFn = fnBody('scrBook');
test('scrBook function exists', bookFn.length > 0);
test('scrBook uses b.ref dynamically (not hardcoded, set to KMN-2412-0188 in state)', bookFn.includes('b.ref') && src.includes('KMN-2412-0188'));
test('scrBook contains ชำระเงิน button', bookFn.includes('ชำระเงิน'));
test('scrBook contains tabbar (LINE tab nav)', bookFn.includes('tabbar'));
test('scrBook not rerouted to website', !bookFn.includes('websiteHTML') && !bookFn.includes('wgosignin'));

// Summary
console.log(`\n${'='.repeat(40)}`);
console.log(`TOTAL: ${pass + fail} tests  |  ${pass} passed  |  ${fail} failed`);
console.log('='.repeat(40) + '\n');
process.exit(fail > 0 ? 1 : 0);
