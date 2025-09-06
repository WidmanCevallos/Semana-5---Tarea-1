import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UsuariosService } from '../../Services/usuarios.service';
import { FormsModule } from '@angular/forms';   
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-usuarios',
  standalone: true,             
  imports: [FormsModule, CommonModule], 
  template: `
    <h2>Login</h2>
    <form (ngSubmit)="onSubmitLogin()">
      <input [(ngModel)]="email" name="email" placeholder="Correo" required />
      <input [(ngModel)]="password" type="password" name="password" placeholder="Contraseña" required />
      <button type="submit">Ingresar</button>
    </form>

    <button (click)="onLogout()">Cerrar sesión</button>
    <button (click)="checkSession()">Verificar sesión</button>
  `,
})
export class UsuariosComponent {
  email = '';
  password = '';

  constructor(private usuariosService: UsuariosService, private router: Router) {}

  onSubmitLogin() {
  const body = { correo: this.email.trim(), pwd: this.password.trim() }; 
  this.usuariosService.login(body.correo, body.pwd).subscribe({
    next: res => {
      console.log('Login correcto:', res);
      this.router.navigate(['/dashboard']);
    },
    error: () => alert('Correo o contraseña incorrectos')
  });
}


  onLogout() {
    this.usuariosService.logout().subscribe(() => console.log('Sesión cerrada'));
  }

  checkSession() {
    this.usuariosService.me().subscribe({
      next: res => console.log('Usuario logueado:', res),
      error: () => console.log('No hay sesión activa')
    });
  }
}

