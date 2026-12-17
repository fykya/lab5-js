import { DiscountCart } from './DiscountCart.js';

const carts = [
  new DiscountCart("Иван", 3, false, true),
  new DiscountCart("Анна", 5, true, false)
];

carts[0].show();
console.log("---");
carts[1].show();
