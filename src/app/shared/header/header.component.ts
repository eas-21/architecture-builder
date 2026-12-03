import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive , Router} from '@angular/router';
import { AuthService } from '../../Services/Shared/auth.service';
@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly isMenuOpen = signal(false);
  private auth = inject(AuthService);
  private router = inject(Router);
  toggleMenu(): void {
    this.isMenuOpen.update(open => !open);
  }
  get loggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  
}
