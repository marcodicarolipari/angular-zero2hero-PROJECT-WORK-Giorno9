// app/shared/components/bank-card/bank-card.component.ts

// OPZIONE 1: Emulated (DEFAULT) — raccomandato per la maggior parte dei casi
import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-bank-card',
  standalone: true,
  // encapsulation: ViewEncapsulation.Emulated, // questo è il default — non serve specificarlo
  template: `<div class="card">Carta di Credito</div>`,
  styles: [
    `
      .card {
        background: #1a237e;
        color: white;
        padding: 16px;
        border-radius: 8px;
      }
    `,
  ],
  // Angular genera: [_ngcontent-abc123] .card { ... }
  // Così gli stili sono scoped solo a questo componente
})
export class BankCardComponent {}

// OPZIONE 2: ShadowDom — per componenti distribuiti come librerie
@Component({
  selector: 'app-bank-card-isolated',
  standalone: true,
  encapsulation: ViewEncapsulation.ShadowDom,
  // Usa il vero Shadow DOM: incapsulamento reale
  // Gli stili NON sono influenzabili dall'esterno (nessun override da CSS globale)
  // Ideale per: componenti UI distribuiti come npm package
  // Attenzione: alcune librerie CSS (es. Bootstrap) non penetrano il Shadow DOM
  template: `<div class="card">Carta Isolata</div>`,
  styles: [
    `
      .card {
        background: #c62828;
        color: white;
      }
    `,
  ],
})
export class BankCardIsolatedComponent {}

// OPZIONE 3: None — per override di librerie terze parti
@Component({
  selector: 'app-chart-wrapper',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  // Stili GLOBALI: influenzano tutta la pagina
  // Usato per sovrascrivere gli stili interni di una libreria di charting
  // come Chart.js o D3 che generano elementi DOM fuori dall'albero del componente
  template: `<div class="chart-container"><canvas #chart></canvas></div>`,
  styles: [
    // Questi stili diventano globali — attenzione ai nomi delle classi!
    `
      .chart-container {
        width: 100%;
        height: 400px;
      }
    `,
    `
      .chartjs-tooltip {
        background: #1a237e !important;
      }
    `, // override stile Chart.js
  ],
})
export class ChartWrapperComponent {}
