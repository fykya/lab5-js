export class ShoppingCart {
  #owner;
  #itemsCount;
  #isPaid;

  constructor(owner = "Покупатель", itemsCount = 0, isPaid = false) {
    this.#owner = owner;
    this.#itemsCount = itemsCount;
    this.#isPaid = isPaid;
  }

  get owner() {
    return this.#owner;
  }
  set owner(value) {
    this.#owner = value;
  }

  get itemsCount() {
    return this.#itemsCount;
  }
  set itemsCount(value) {
    this.#itemsCount = value;
  }

  get isPaid() {
    return this.#isPaid;
  }
  set isPaid(value) {
    this.#isPaid = value;
  }

  show() {
    console.log("Владелец:", this.#owner);
    console.log("Товаров:", this.#itemsCount);
    console.log("Оплачена:", this.#isPaid);
  }

  delete() {
    this.#owner = null;
    this.#itemsCount = null;
    this.#isPaid = null;
    Object.freeze(this);
  }

  copy() {
    return this;
  }

  #payCart() {
    this.#isPaid = true;
  }

  checkout() {
    this.#payCart();
  }

  static clone(cart) {
    return new ShoppingCart(cart.owner, cart.itemsCount, cart.isPaid);
  }
}
