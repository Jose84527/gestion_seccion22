import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "tipo",
    "montoDocenteWrapper",
    "montoAdministrativoWrapper",
    "porcentajeWrapper",
    "montoDocente",
    "montoAdministrativo",
    "porcentaje"
  ]

  connect() {
    this.toggle()
  }

  toggle() {
    if (!this.hasTipoTarget) return

    const tipo = this.tipoTarget.value

    const usaMontosFijos = tipo === "fija" || tipo === "mixta"
    const usaPorcentaje = tipo === "porcentaje" || tipo === "mixta"

    this.setFieldState(this.montoDocenteWrapperTarget, this.montoDocenteTarget, usaMontosFijos)
    this.setFieldState(this.montoAdministrativoWrapperTarget, this.montoAdministrativoTarget, usaMontosFijos)
    this.setFieldState(this.porcentajeWrapperTarget, this.porcentajeTarget, usaPorcentaje)
  }

  setFieldState(wrapper, input, enabled) {
    wrapper.hidden = !enabled
    input.disabled = !enabled

    if (!enabled) {
      input.value = ""
    }
  }
}