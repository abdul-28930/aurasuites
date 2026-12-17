import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT, callLink, fallbackHotels, whatsappLink } from '../data/hotels';

test('one booking number for every location: WhatsApp and calls', () => {
  assert.equal(CONTACT.phone, '9600188525');
  assert.equal(CONTACT.phoneDisplay, '+91 96001 88525');
  assert.equal(callLink(), 'tel:+919600188525');
  assert.equal(whatsappLink(), 'https://wa.me/919600188525');
  assert.ok(fallbackHotels.length >= 3 && fallbackHotels.every((h) => h.phone === '9600188525'));
});

test('the WhatsApp link carries a ready-typed message, safely encoded', () => {
  const url = whatsappLink('Hello Aura Suites, my booking reference is ASU-ABC123 (Aura Suites Aluva & Co).');
  assert.ok(url.startsWith('https://wa.me/919600188525?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), 'Hello Aura Suites, my booking reference is ASU-ABC123 (Aura Suites Aluva & Co).');
  assert.equal(url.match(/\?/g)!.length, 1);
  assert.ok(!url.includes(' ') && !url.includes('&Co'));
});

import { newDb } from './helpers';

test('database: every hotel (starter data included) has the one booking number, and the file is safe to run twice', async () => {
  const { rpc } = await newDb(true); // newDb runs every migration twice
  const hotels = (await rpc('admin_list_hotels', {})).hotels;
  assert.ok(hotels.length >= 3);
  assert.ok(hotels.every((h: any) => h.phone === '9600188525'), JSON.stringify(hotels.map((h: any) => h.phone)));
});
