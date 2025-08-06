import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["input", "items"];
  // when my JS sees the data-controller="list"

  connect() {
    console.log(this.element);
    // console.log(this.itemsTarget);
  }

  add(event) {
    event.preventDefault(); // stop the page from reloading
    // setup a target on my input
    // setup a target on my list
    // get the value from the input
    const item = this.inputTarget.value;

    // create an <li> for the item
    const li = `
      <li data-controller="list-item" class="list-group-item d-flex justify-content-between">
        <div>${item}</div>
        <button data-action="click->list-item#remove" class="btn btn-sm">
          <i class="fa-solid fa-circle-xmark text-secondary"></i>
        </button>
      </li>
    `;
    // add the li into the list
    // this.itemsTarget.innerHTML = li;
    this.itemsTarget.insertAdjacentHTML("beforeend", li);
    // this.inputTarget.value = ""
    event.currentTarget.reset();
  }
}
