import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NotificationService } from "../../services/notification.service";

@Component({
  selector: "app-notification",
  standalone: true,
  imports: [CommonModule],
  // Component-level provider: creates a NEW, isolated NotificationService
  // instance scoped to this component (and its children) instead of
  // reusing the app-wide singleton that providedIn: "root" would give.
  providers: [NotificationService],
  template: `
    <div>
      <button (click)="addMessage()">Add Notification</button>
      <ul>
        <li *ngFor="let msg of notificationService.getAll()">{{ msg }}</li>
      </ul>
    </div>
  `
})
export class NotificationComponent {
  notificationService = inject(NotificationService);

  addMessage(): void {
    this.notificationService.push("New notification at " + new Date().toLocaleTimeString());
  }
}
