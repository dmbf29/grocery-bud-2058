import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  // static targets = ["input", "items"];
  // when my JS sees the data-controller="list"

  // connect() {
  //   console.log(this.inputTarget);
  //   console.log(this.itemsTarget);
  // }

  remove(event) {
    // to access the element where we put the controller -> this.element
    // we dont need a target on the element where the controller is
    this.element.remove();
  }
}
