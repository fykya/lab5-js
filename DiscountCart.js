import { ShoppingCart } from './ShoppingCart.js';

export class DiscountCart extends ShoppingCart {
  #hasPromoCode;

  constructor(owner = "Покупатель", itemsCount = 0, isPaid = false, hasPromoCode = false) {
    super(owner, itemsCount, isPaid);
    this.#hasPromoCode = hasPromoCode;
  }

  get hasPromoCode() {
    return this.#hasPromoCode;
  }
  set hasPromoCode(value) {
    this.#hasPromoCode = value;
  }

  show() {
    super.show();
    console.log("Есть промокод:", this.#hasPromoCode);
  }

  delete() {
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(cart) {
    return new DiscountCart(
      cart.owner,
      cart.itemsCount,
      cart.isPaid,
      cart.hasPromoCode
    );
  }
}
