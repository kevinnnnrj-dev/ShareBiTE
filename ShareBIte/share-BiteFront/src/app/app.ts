import { Component, signal } from '@angular/core';
import { ChatWidget } from './chat/chat-widget';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, ChatWidget],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('share-bitee');
}
