const name = 'Anil Jat'

export const siteConfig = {
  name,
  role: 'Freelance Web Developer',
  tagline: 'Main Indian businesses ke liye modern 3D websites banata hoon — jo customer laate hain.',
  city: 'Rajkot, Gujarat',
  phone: '+91-9173307307',
  whatsapp: '+91-9173307307',
  email: 'jatanil7307@gmail.com',
  // Sirf sach wale numbers rakhein
  stats: [
    { label: 'Sites Delivered', value: '5+' },
    { label: 'Avg. Delivery Time', value: '3 Days' },
    { label: 'Client Rating', value: '5.0' },
    { label: 'Industries Served', value: '4+' },
  ],
  // icon: 'rocket' | 'store' | 'box'
  services: [
    { icon: 'rocket', title: 'Landing Page — ₹2,999', desc: 'Ek page jo aapka offer saaf dikhaye.', features: ['1 page', 'Mobile friendly', 'WhatsApp button'] },
    { icon: 'store', title: 'Business Website — ₹5,999', desc: 'Poore business ki online pehchaan.', features: ['5 sections tak', 'Gallery aur Google Map', 'Basic SEO'] },
    { icon: 'box', title: '3D Booking Website — ₹10,999', desc: '3D look ke saath seedhi booking enquiry.', features: ['3D visuals', 'Booking form', 'WhatsApp par enquiry'] },
  ],
  // demoUrl khali ho to button WhatsApp par demo maangta hai
  projects: [
    { title: '3D Logistics Website', subtitle: 'Transport aur loading vehicle', description: 'Vehicle booking aur delivery enquiry wali demo site.', tags: ['3D', 'Booking', 'Logistics'], demoUrl: '', emoji: '🚚', gradient: 'from-orange-100 to-amber-200' },
    { title: '3D Restaurant Website', subtitle: 'Restaurant aur cafe', description: 'Menu, photos aur table booking wali demo site.', tags: ['3D', 'Menu', 'Reservation'], demoUrl: '', emoji: '🍽️', gradient: 'from-rose-100 to-orange-200' },
  ],
  process: [
    { step: '01', title: 'Discovery Call', desc: 'Aapka business aur zaroorat samajhte hain.' },
    { step: '02', title: 'Design & Build', desc: 'Design dikhata hoon, phir site banata hoon.' },
    { step: '03', title: 'Launch', desc: 'Domain jodkar site live karte hain.' },
    { step: '04', title: 'Support', desc: 'Launch ke baad chhote changes mein madad.' },
  ],
  pricing: [
    { name: 'Starter', price: '₹4,999', desc: 'Naye business ke liye', features: ['1 page website', 'Mobile responsive', 'WhatsApp + Call button', '1 revision'], highlight: false },
    { name: 'Business', price: '₹9,999', desc: 'Sabse popular', features: ['5 sections tak', 'Gallery + Map', 'Basic SEO', '2 revisions'], highlight: true },
    { name: 'Premium 3D', price: '₹19,999', desc: 'Sabse alag dikhne ke liye', features: ['3D design', 'Booking form', 'SEO setup', '3 revisions'], highlight: false },
  ],
  // SAMPLE text. Live karne se pehle asli client reviews daalein, ya [] kar dein (section chhup jayega)
  testimonials: [
    { name: 'Sample Client 1', business: 'Restaurant (sample)', text: 'Yahan asli client ka review aayega.', rating: 5 },
    { name: 'Sample Client 2', business: 'Transport (sample)', text: 'Yahan asli client ka review aayega.', rating: 5 },
    { name: 'Sample Client 3', business: 'Retail shop (sample)', text: 'Yahan asli client ka review aayega.', rating: 5 },
  ],
  faqs: [
    { q: 'Website kitne din mein banegi?', a: 'Simple site aam taur par 3 din mein. 3D site mein zyada time lag sakta hai; pehle hi bata diya jayega.' },
    { q: 'Domain ka kharcha alag hai?', a: 'Haan. Domain aapke naam par kharida jata hai aur uska yearly charge alag hota hai.' },
    { q: 'Advance dena padta hai?', a: 'Haan, 50% advance aur baaki 50% site live hone se pehle.' },
    { q: 'Baad mein changes ho sakte hain?', a: 'Haan. Plan ke revisions included hain, uske baad ke changes ka alag charge hota hai.' },
    { q: 'Kya Google par ranking milegi?', a: 'Basic SEO setup hota hai, lekin ranking ki guarantee koi nahi de sakta.' },
  ],
  waMessages: {
    general: `Hi ${name}, mujhe apne business ke liye website banwani hai.`,
    starter: `Hi ${name}, mujhe Starter plan (₹2,999) ke baare mein jaanna hai.`,
    business: `Hi ${name}, mujhe Business plan (₹5,999) ke baare mein jaanna hai.`,
    premium: `Hi ${name}, mujhe Premium 3D plan (₹10,999) ke baare mein jaanna hai.`,
  },
}
