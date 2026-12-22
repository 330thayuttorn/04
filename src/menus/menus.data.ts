// รูปแบบตรงกับตาราง menus ขั้นที่ 1 (ยังไม่มี sku)
export type MenuSeed = {
  id: number; name: string; category: string; price: number; spicyLevel: number;
};

export const menus: MenuSeed[] = [
  { id: 1,  name: 'ข้าวกะเพราไก่ไข่ดาว', category: 'rice',    price: 50, spicyLevel: 3 },
  { id: 2,  name: 'ข้าวมันไก่',          category: 'rice',    price: 45, spicyLevel: 0 },
  { id: 3,  name: 'ก๋วยเตี๋ยวเรือ',       category: 'noodle',  price: 55, spicyLevel: 2 },
  { id: 4,  name: 'ผัดซีอิ๊วหมู',         category: 'noodle',  price: 50, spicyLevel: 0 },
  { id: 5,  name: 'ชาเย็น',              category: 'drink',   price: 25, spicyLevel: 0 },
  { id: 6,  name: 'กาแฟโบราณ',           category: 'drink',   price: 30, spicyLevel: 0 },
  { id: 7,  name: 'บัวลอยไข่หวาน',        category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 8,  name: 'ข้าวเหนียวมะม่วง',     category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 9,  name: 'ข้าวผัดพริกแกงหมู',    category: 'rice',    price: 55, spicyLevel: 5 },
  { id: 10, name: 'บะหมี่ต้มยำ',          category: 'noodle',  price: 60, spicyLevel: 4 },
];
