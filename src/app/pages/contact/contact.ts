import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  openInstagram() {
    window.open("https://ig.me/m/thekrochet_", "_blank");
  }

  customOrder() {
    const msg = `Hi there 👋\nI would like to place a custom crochet order.\n\nMy requirements:\n• Product:\n• Color:\n• Size / Details:\n\nPlease guide me further. Thank you 💛`;
    navigator.clipboard.writeText(msg).finally(() => { window.open("https://ig.me/m/thekrochet_", "_blank"); });
  }

  collabOrder() {
    const msg = `Hello 👋\nI’m interested in collaborating with TheKrochet.\n\nPlease share the collaboration details.\nLooking forward to your response.`;
    navigator.clipboard.writeText(msg).finally(() => { window.open("https://ig.me/m/thekrochet_", "_blank"); });
  }
}
