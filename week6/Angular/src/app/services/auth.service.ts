import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class AuthService {
  // Hardcoded for demo purposes - flip to test the guard
  isLoggedIn = true;
}
