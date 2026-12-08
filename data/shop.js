/* =====================================================================
   SHOP — one block = one product.
   preview → a square image, e.g. 'shop/inx-pen.png'
             (or 'pen' for the simple drawing until the render is in)
   images  → extra pictures shown on the product page, e.g. ['shop/inx-pen-1.jpg', 'shop/inx-pen-2.jpg']
   price   → '' while it's not for sale yet
   options → choices shown as buttons (leave [] for none)
   buy     → link to the checkout (Stripe, Shopify, Gumroad...), '' = coming soon
   ===================================================================== */
window.SHOP = [
  {
    id: 'buy-inx-pen',
    name: 'INX PEN',
    kind: 'Pen · INX-PEN-0.0',
    preview: 'shop/inx-pen.jpg',
    images: ['shop/inx-pen-flatlay.jpg'],
    price: '',
    status: 'Coming soon',
    line: 'A slim hex pen, printed in-house. All matte black.',
    details: [
      'Crisp matte-black hex body, 8.4 mm across',
      'Long tapered tip and a dotted grip band',
      'Domed end that unscrews to change the refill',
      'Cap that posts on the back',
      'Takes a standard G2 refill',
      'Engraved "made in The Earth"'
    ],
    options: [],
    buy: ''
  }
];
