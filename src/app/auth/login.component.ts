// // src/app/auth/login.component.ts
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
// import { AuthService } from '../core/auth.service';
// import { Router } from '@angular/router';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { MatCardModule } from '@angular/material/card';
// import { MatIconModule } from '@angular/material/icon';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   styleUrls: ['./login.component.scss'],
//   imports: [
//     CommonModule, ReactiveFormsModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatButtonModule,
//     MatCardModule,
//     MatIconModule],
//   templateUrl: './login.component.html',
// })
// export class LoginComponent {
//   loginForm: FormGroup;
//   errorMessage: string | null = null;

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService,
//     private router: Router,
//     public auth: AuthService
//   ) {
//     this.loginForm = this.fb.group({
//       email: [''],
//       password: [''],
//     });
//   }

//   submit() {
//     if (this.loginForm.valid) {
//       this.authService.login(this.loginForm.value).subscribe({
//         next: (res) => {
//           this.authService.setToken(res.token);

//           const role = this.authService.getUserRole();

//           // Role-based navigation
//           if (role === 'ADMIN') {
//             this.router.navigate(['/admin-dashboard']);
//           } else if (role === 'CUSTOMER') {
//             this.router.navigate(['/user-dashboard']);
//           } else {
//             this.router.navigate(['/unauthorized']);
//           }
//         },
//         error: (err) => {
//         console.error('Login failed', err);
//         this.errorMessage = 'Invalid email or password. Please try again.';
//       }
//       });
//     }
// }

// }

// src/app/auth/login.component.ts - Updated with RouterModule
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  styleUrls: ['./login.component.scss'],
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    public auth: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: [''],
      password: [''],
    });
  }

  submit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (res) => {
          this.authService.setToken(res.token);

          const role = this.authService.getUserRole();

          // Role-based navigation
          if (role === 'ADMIN') {
            this.router.navigate(['/admin-dashboard']);
          } else if (role === 'CUSTOMER') {
            this.router.navigate(['/user-dashboard']);
          } else {
            this.router.navigate(['/unauthorized']);
          }
        },
        error: (err) => {
        console.error('Login failed', err);
        this.errorMessage = 'Invalid email or password. Please try again.';
      }
      });
    }
  }
}