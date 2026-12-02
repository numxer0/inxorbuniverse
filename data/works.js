/* =====================================================================
   WORKS — finished things. One block = one project folder on your Mac.
   Add a block only when you release something.
   tags  → which menus it appears in: sound, dedcyte, visuals, shop
   fullscreen → true = its page opens as a full-screen picture (look = 'url(works/dedcyte.jpg)')
   look  → cover: 'decay' | 'cosmos' | 'grain' | 'red' ... or a real image:
           'url(works/dedcyte.jpg)'
   ===================================================================== */
window.WORKS = [
  { id:'dedcyte', title:'DEDCYTE', tags:['dedcyte','sound','visuals'], kind:'A game', status:'In development', year:'2027', look:'decay', featured:true, fullscreen:true,
    line:'A lonely mechanical world, and a machine that finds out it belongs.',
    about:'A short, linear game made in Blender and Godot. Every model, animation, sound and note of music is made in-house. Most stories about machines are warnings. This one is not.',
    action:{ label:'Coming 2027', href:'' } },
  { id:'13800000000', title:'13,800,000,000', tags:['sound','visuals'], status:'Mastered', year:'2026', look:'cosmos', featured:true,
    line:'Atmospheric score and sound design.',
    about:'The first INXORB release: 13.8 billion years, the age of everything, in one piece of music. Mastered, with original artwork.',
    action:{ label:'Release pending', href:'' } },
  { id:'object-01', title:'OBJECT_01', tags:['shop'], status:'Coming soon', year:'2026', look:'red', featured:true,
    line:'Limited-run hardware object and decals.',
    about:'The first physical INXORB artifact. CAD files will follow.',
    action:{ label:'View in shop', href:'#buy-object-01' } },
];
