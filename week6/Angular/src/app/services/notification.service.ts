import { Injectable } from "@angular/core";

// Provided at COMPONENT level (see notification.component.ts) rather than root,
// so each component that provides it gets its own isolated instance/state.
@Injectable()
export class NotificationService {
  private messages: string[] = [];

  push(message: string): void {
    this.messages.push(message);
  }

  getAll(): string[] {
    return this.messages;
  }
}
