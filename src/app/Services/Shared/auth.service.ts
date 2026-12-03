import { Injectable } from '@angular/core';

const SESSION_KEY = 'sendoor_session';

// DEMO ONLY. Anything in front-end code can be read by anyone who opens the browser's
// developer tools, so this keeps casual visitors out but is NOT real security.
// Before the dashboard holds real data, replace login() with a call to your backend
// and keep only the token it returns.
const DEMO_USER = { email: 'admin@example.com', password: '12345' };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private get storage(): Storage | null {
    return typeof sessionStorage === 'undefined' ? null : sessionStorage;
  }

  isLoggedIn(): boolean {
    return !!this.storage?.getItem(SESSION_KEY);
  }

  async login(email: string, password: string): Promise<boolean> {
    // TODO: replace with something like:
    // const response = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    // if (!response.ok) return false;
    // const { token } = await response.json();
    const valid =
      email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password;

    if (!valid) {
      return false;
    }

    this.storage?.setItem(SESSION_KEY, JSON.stringify({ email: email.trim(), at: Date.now() }));
    return true;
  }

  logout(): void {
    this.storage?.removeItem(SESSION_KEY);
  }
}
