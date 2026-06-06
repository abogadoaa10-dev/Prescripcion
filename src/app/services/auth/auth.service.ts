import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, query, orderBy, where, getDocs } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { BehaviorSubject, map, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  idUser: string = '';
  private userDataSubject = new BehaviorSubject<any>(null);
  userData$: Observable<any> = this.userDataSubject.asObservable();
  constructor(private firestore: Firestore, private loader: NgxUiLoaderService,private router: Router) { }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    return !!token;
  }

  observableUserData() {

  }



  logout() {
    localStorage.removeItem('token');
    this.idUser = '';
    this.router.navigate(['/auth/signin']);
  }

  async login(cedula: string): Promise<boolean> {
    if (!cedula) {
      return false;
    }

    try {
      this.loader.start();

      const usuarioEncontrado = await this.searchUser(cedula);

      if (usuarioEncontrado) {
        localStorage.setItem('token', cedula);
        return true;
      }

      return false;

    } catch (error) {
      console.error('Error en login:', error);
      return false;
    } finally {
      this.loader.stop();
    }
  }

  async searchUser(cedula: string): Promise<boolean> {
    try {
      const coleccionUser = collection(this.firestore, 'users');

      const queryUser = query(
        coleccionUser,
        where('identification', '==', cedula)
      );

      const querySnapshot = await getDocs(queryUser);
      console.log("Resultado de la consulta de usuario:", querySnapshot);
      if (!querySnapshot.empty) {
        querySnapshot.forEach((doc) => {
          console.log('Usuario encontrado:', doc.data());
          this.idUser = doc.id;
          localStorage.setItem('docId', this.idUser);
          this.setUserData(doc.data());
        });

        return true;
      } else {
        console.log("No se encontró ningún usuario con esa cédula");
        this.logout();
        return false;
      }

    } catch (error) {
      console.error("Error buscando usuario:", error);
      return false;
    }
  }

  getUserId(): string {
    return this.idUser;
  }

   setUserData(data: any): void {
    this.userDataSubject.next(data);
  }

  // Obtener valor actual
  getUserData(): any {
    return this.userDataSubject.value;
  }

}
