// Starter data SINAWU — karakter menggunakan Unicode Aksara Jawa.
export const nglegena = [
  ['ha','Ha','ꦲ'],['na','Na','ꦤ'],['ca','Ca','ꦕ'],['ra','Ra','ꦫ'],['ka','Ka','ꦏ'],
  ['da','Da','ꦢ'],['ta','Ta','ꦠ'],['sa','Sa','ꦱ'],['wa','Wa','ꦮ'],['la','La','ꦭ'],
  ['pa','Pa','ꦥ'],['dha','Dha','ꦝ'],['ja','Ja','ꦗ'],['ya','Ya','ꦪ'],['nya','Nya','ꦚ'],
  ['ma','Ma','ꦩ'],['ga','Ga','ꦒ'],['ba','Ba','ꦧ'],['tha','Tha','ꦛ'],['nga','Nga','ꦔ'],
].map(([slug,name,character]) => ({slug,name,character}));

export const swara = [
  {name:'A',character:'ꦄ'}, {name:'I',character:'ꦆ'},
  {name:'U',character:'ꦈ'}, {name:'E',character:'ꦌ'}, {name:'O',character:'ꦎ'},
];

export const angkaJawa = Array.from({length:10},(_,n)=>({
  value:n, character:String.fromCodePoint(0xA9D0+n)
}));
