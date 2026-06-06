import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  Auth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  UserCredential
} from '@angular/fire/auth';
import { Firestore, collectionData, collection, query, orderBy, where, getDocs } from '@angular/fire/firestore';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { BehaviorSubject, map, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthAdminService {

  constructor(private auth: Auth, private router:Router) {}



    async login(email: string, password: string): Promise<UserCredential | null> {
    try {
      const result = await signInWithEmailAndPassword(
        this.auth,
        email,
        password
      );

      const user = result.user;

      localStorage.setItem('uid', user.uid);
      localStorage.setItem('email', user.email || '');

      console.log('Login exitoso:', user);

      return result;

    } catch (error) {
      console.error('Error en login:', error);
      return null;
    }
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    localStorage.clear();
    console.log('Sesión cerrada');
    this.router.navigateByUrl('/admin-login');
  }

  // =========================
  // USUARIO ACTUAL
  // =========================
  getCurrentUser() {
    return this.auth.currentUser;
  }

  // =========================
  // VALIDAR SESIÓN
  // =========================
  isLoggedIn(): boolean {
    return !!localStorage.getItem('uid');
  }
}
