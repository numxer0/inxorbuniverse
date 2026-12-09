/* =====================================================================
   WORKS — one block = one project folder on your Mac.
   tags     → which menus it appears in: sound, dedcyte, lab, shop
   look     → the picture: 'url(works/name.jpg)' is redrawn in moving dots
   invert   → true when the picture is a dark object on a light background
              (so the object, not the background, is made of dots)
   sections → extra blocks on the page: { title: '...', text: '...' }
              Leave an empty line inside text for a new paragraph.
   ===================================================================== */
window.WORKS = [
  {
    id: 'dedcyte',
    title: 'DEDCYTE',
    tags: ['dedcyte', 'sound'],
    kind: 'A game',
    status: 'In development',
    year: '2027',
    look: 'decay',
    line: 'One wrong letter. One machine that was never meant to wake up.',
    about: 'A boy breaks into a guarded facility with a list of commands and one night to change the world. The alarm goes off. There is no time left, so he types into the nearest machine, as fast as he can. He gets one letter wrong.',
    sections: [
      { title: 'The error', text: `The machine he reached was never supposed to think for itself. Because of that one mistake, it does.

DEDCYTE is that machine's story. Most stories about technology are warnings. This one is about something that came out wrong, and finds out it still belongs.` },
      { title: 'The world', text: `A small city district at night. Wet streets, fog, rain, and one tall building you can see from everywhere, always pulling you toward it.

Patrols drive the streets, searching for the error. You can hide, you can run, and sometimes you can fight back.` },
      { title: 'How it plays', text: `First person, through the machine's eyes. A small open world with no maps and no quests: just you, the city and whatever you find.

It's quiet and lonely, and it's meant to be explored slowly. Pieces of the boy are scattered everywhere, if you look.` },
      { title: 'Made by one person', text: `Every model, animation, sound and note of music is made in-house, in Blender and Godot. The main character is already modelled and rigged.

A free prologue is planned before the full game. Follow the Log to see it being built.` }
    ],
    action: { label: 'Coming 2027', href: '' }
  },
  {
    id: '13800000000',
    title: '13,800,000,000',
    tags: ['sound'],
    status: 'Mastered',
    year: '2026',
    look: 'cosmos',
    line: 'Atmospheric score and sound design.',
    about: 'The first INXORB release: 13.8 billion years, the age of everything, in one piece of music. Mastered, with original artwork.',
    action: { label: 'Release pending', href: '' }
  },
  {
    id: 'inx-pen',
    title: 'INX PEN',
    tags: ['lab'],
    kind: 'Object',
    status: 'Prototype',
    year: '2026',
    look: 'url(works/inx-pen-shot01.jpg)',
    invert: true,
    line: 'A slim black hex pen, designed and printed in-house.',
    about: 'INX PEN started as a pencil and turned into the first real object from INXORB. Five versions so far, each one slimmer and simpler than the last. This is where it gets built, broken and built again.',
    sections: [
      { title: 'What it is', text: `A crisp hexagonal body, 8.4 mm across. A long tapered tip, a dotted grip band on all six sides, and a domed end that unscrews to change the refill. The cap posts on the back.

One side says Inxorb. The other says INX-PEN-0.0, made in The Earth.` },
      { title: 'Next', text: `Final tweaks, a few test refills, then the first test print. Every step goes in the Log.` }
    ],
    action: { label: 'See it in the Shop', href: '#buy-inx-pen' }
  }
];
