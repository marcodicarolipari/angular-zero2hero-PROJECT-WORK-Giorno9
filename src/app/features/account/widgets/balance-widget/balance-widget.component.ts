// app/features/account/widgets/balance-widget/balance-widget.component.ts
import {
  Component,
  Input,
  ChangeDetectionStrategy,
  inject,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/common';

// ChangeDetectionStrategy.OnPush: Angular controlla questo componente SOLO quando:
// 1. @Input() saldo o @Input() titolare cambiano RIFERIMENTO (non valore)
// 2. Un evento DOM ha origine in questo componente (es. click su un bottone)
// 3. Un Observable via async pipe emette un nuovo valore
// 4. Un Signal usato nel template emette
// Risultato: con 50 widget in dashboard, il change detection è drasticamente ridotto
@Component({
  selector: 'app-balance-widget',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush, // 🔑 La chiave delle performance
  template: `
    <div class="balance-card">
      <h3>Saldo Disponibile</h3>
      <!-- CurrencyPipe: formatta il numero come valuta (es. €12.345,67) -->
      <p class="balance-amount">
        {{ saldo | currency: 'EUR' : 'symbol' : '1.2-2' : 'it-IT' }}
      </p>
      <p class="account-holder">{{ titolare }}</p>
    </div>
  `,
  styles: [
    `
      .balance-card {
        background: linear-gradient(135deg, #1a237e, #283593);
        color: white;
        padding: 24px;
        border-radius: 12px;
      }
      .balance-amount {
        font-size: 2rem;
        font-weight: bold;
      }
    `,
  ],
})
export class BalanceWidgetComponent {
  // Con OnPush, Angular rileva il cambiamento SOLO se il riferimento cambia
  // SBAGLIATO (OnPush non rileva):
  //   this.account.saldo = 1500; → stesso riferimento → nessun CD
  // CORRETTO (OnPush rileva):
  //   this.account = { ...this.account, saldo: 1500 }; → nuovo riferimento → CD triggerato
  @Input() saldo: number = 0;
  @Input() titolare: string = '';
}
