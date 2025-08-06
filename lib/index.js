// Stimulus
// C - Controller -> list
// A - Action -> click of the remove button
// T - Target(s) -> li

import { Application } from "@hotwired/stimulus";
import ListController from "./controllers/list_controller.js";
import ListItemController from "./controllers/list_item_controller.js";

window.Stimulus = Application.start();
// data-controller="list"
Stimulus.register("list", ListController);
Stimulus.register("list-item", ListItemController);
