import { Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { environment } from '../../environments/environment.development';

interface Contact { id: number; name: string; role: string; }
interface Message { id: number; senderId: number; recipientId: number; text: string; sentAt: string; }

@Component({
  selector: 'app-chat-widget',
  imports: [FormsModule],
  templateUrl: './chat-widget.html'
})
export class ChatWidget implements OnDestroy {
  open = false;
  contacts: Contact[] = [];
  selected: Contact | null = null;
  messages: Message[] = [];
  draft = '';
  error = '';
  busy = false;
  me = 0;
  private connection?: HubConnection;
  private selection = 0;
  private token = '';
  private session() {
    try { return JSON.parse(localStorage.getItem('userData') || '{}'); } catch { return {}; }
  }
  get available() {
    const u = this.session();
    return !!u.token && ['Admin', 'Donor', 'Food Seeker'].includes(u.userRole);
  }
  async toggle() {
    this.open = !this.open;
    if (!this.open) return;
    const u = this.session();
    if (!u.token || this.busy) return;
    if (this.connection && this.token === u.token && this.connection.state === HubConnectionState.Connected) return;
    this.busy = true; this.error = '';
    try {
      await this.connection?.stop();
      this.contacts = []; this.messages = []; this.selected = null;
      this.me = Number(u.userId); this.token = u.token;
      const url = environment.API_URL.replace(/\/api\/?$/, '') + '/hubs/chat';
      const c = new HubConnectionBuilder().withUrl(url, { accessTokenFactory: () => u.token }).withAutomaticReconnect().build();
      this.connection = c;
      c.on('ReceiveMessage', (m: Message) => {
        if (this.selected && ((m.senderId === this.me && m.recipientId === this.selected.id) ||
            (m.senderId === this.selected.id && m.recipientId === this.me))) this.merge([m]);
      });
      c.onreconnecting(() => this.error = 'Reconnecting…');
      c.onreconnected(async () => {
        this.error = '';
        if (this.selected) await this.select(this.selected);
      });
      c.onclose(() => this.error = 'Disconnected. Close and reopen chat to reconnect.');
      await c.start();
      this.contacts = await c.invoke<Contact[]>('GetContacts');
    } catch { this.error = 'Could not connect to chat. Check the API and sign in again.'; }
    finally { this.busy = false; }
  }
  private merge(incoming: Message[]) {
    const all = new Map<number, Message>();
    for (const m of [...this.messages, ...incoming]) all.set(m.id, m);
    this.messages = [...all.values()].sort((a, b) => a.id - b.id);
  }
  async select(contact: Contact) {
    const seq = ++this.selection;
    this.selected = contact; this.messages = []; this.draft = ''; this.error = '';
    try {
      const history = await this.connection!.invoke<Message[]>('GetHistory', contact.id);
      if (seq === this.selection) this.merge(history);
    } catch { if (seq === this.selection) this.error = 'Could not load conversation.'; }
  }
  async send() {
    const text = this.draft.trim(), target = this.selected;
    if (!text || !target || this.busy || !this.connection) return;
    this.busy = true; this.error = '';
    try {
      await this.connection.invoke('SendMessage', target.id, text);
      if (this.selected?.id === target.id && this.draft.trim() === text) this.draft = '';
    } catch { this.error = 'Message not sent. Please reconnect and try again.'; }
    finally { this.busy = false; }
  }
  ngOnDestroy() { void this.connection?.stop(); }
}
