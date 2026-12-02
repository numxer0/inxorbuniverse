/* =====================================================================
   SHOP — one block = one product.
   preview → 'box' (3D enclosure) | 'decals' (floating stickers)
             or a real photo later: 'shop/object-01.jpg'
   price   → '' while it's not for sale yet
   options → choices shown as buttons (leave [] for none)
   buy     → link to the checkout (Stripe, Shopify, Gumroad...), '' = coming soon
   ===================================================================== */
window.SHOP = [
  {
    id: 'buy-object-01',
    name: 'OBJECT_01',
    kind: 'Hardware object',
    preview: 'box',
    price: '',
    status: 'First drop · limited run',
    line: 'A 3D-printed enclosure that gives old hardware a second life.',
    details: ['Designed and printed in-house', 'Fits repurposed small-form-factor boards', 'Numbered, limited run', 'CAD files to follow'],
    options: ['Black', 'White'],
    buy: ''
  },
  {
    id: 'buy-fish-decals',
    name: 'Fish decals',
    kind: 'Decal set',
    preview: 'decals',
    price: '',
    status: 'First drop',
    line: 'The INXORB mark, cut as stickers for laptops, cases and enclosures.',
    details: ['Set of three', 'Matte vinyl', 'Black, white and signal red'],
    options: [],
    buy: ''
  }
];
