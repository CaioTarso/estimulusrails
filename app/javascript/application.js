// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import { Application } from "@hotwired/stimulus"
import TesteController from "./controllers/teste_controller.js"

window.Stimulus = Application.start()
Stimulus.register("teste", TesteController)
