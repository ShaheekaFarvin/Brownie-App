// Replace the frames in /public/sequence and update `count` here. See public/sequence/README.md
const pad = (n) => String(n).padStart(4, '0');
export const SEQUENCE = {
  desktop: { count: 70, scrollScreens: 5, path: (n) => `/sequence/desktop/frame_${pad(n)}.webp` },
  mobile: { count: 35, scrollScreens: 3.5, path: (n) => `/sequence/mobile/frame_${pad(n)}.webp` },
};
export const STAGES = [
  { title: 'Ingredients', text: 'Cocoa, flour, eggs, butter, sugar and real chocolate. Nothing more than we need.' },
  { title: 'Mixing', text: 'Everything comes together into a thick, glossy batter.' },
  { title: 'Pouring', text: 'Rich batter poured into the tray, smooth and slow.' },
  { title: 'Baking', text: 'Into the oven, where the crackly top and fudgy centre are born.' },
  { title: 'Fresh from the oven', text: 'A deep chocolate surface with a fudgy bite.' },
  { title: 'Cutting', text: 'One clean cut reveals the soft, gooey middle.' },
  { title: 'Ready for you', text: 'Boxed fresh and on its way to your door.' },
];
