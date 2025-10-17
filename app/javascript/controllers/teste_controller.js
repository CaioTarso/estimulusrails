import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["valor"]

  incrementar() {
    this.valorTarget.textContent = parseInt(this.valorTarget.textContent) + 1
  }
}
