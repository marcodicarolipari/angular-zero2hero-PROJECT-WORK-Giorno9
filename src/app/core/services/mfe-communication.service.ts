// app/core/services/mfe-communication.service.ts
// Servizio nella SHELL che permette ai remote di comunicare
// tramite Custom Events (browser-native, cross-app)
import { Injectable, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';

export interface MfeEvent<T = unknown> {
  type: string; // 'user:logout', 'account:updated', 'navigation:request'
  payload: T;
  source: string; // 'shell' | 'investimenti' | 'assicurazioni'
}

@Injectable({ providedIn: 'root' })
export class MfeCommunicationService implements OnDestroy {
  // Subject per eventi interni Angular (tra componenti dello stesso MFE)
  private eventBus$ = new Subject<MfeEvent>();
  events$ = this.eventBus$.asObservable();

  // Emette un evento tramite CustomEvent del browser
  // Questo attraversa i confini dei MFE perché tutti condividono il documento HTML
  emit<T>(type: string, payload: T, source: string = 'shell'): void {
    const event: MfeEvent<T> = { type, payload, source };

    // 1. Notifica i listener Angular nello stesso MFE
    this.eventBus$.next(event as MfeEvent);

    // 2. Notifica altri MFE tramite CustomEvent browser-native
    // dispatchEvent su window: tutti i MFE che ascoltano window ricevono l'evento
    window.dispatchEvent(
      new CustomEvent('liparibank:event', { detail: event }),
    );
  }

  // Ascolta eventi provenienti da altri MFE tramite window
  listenFromRemotes(callback: (event: MfeEvent) => void): () => void {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<MfeEvent>;
      callback(customEvent.detail);
    };
    window.addEventListener('liparibank:event', handler);
    // Restituisce una funzione di cleanup per rimuovere il listener
    return () => window.removeEventListener('liparibank:event', handler);
  }

  ngOnDestroy(): void {
    this.eventBus$.complete();
  }
}
