import { Injectable } from '@angular/core';
import { Firestore, addDoc, collection, getDocs, query, where } from '@angular/fire/firestore';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { AuthService } from '../auth/auth.service';
import { doc, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class MaviseLoadService {
  usersWithProcesses: any[] = [];

  constructor(private firestore: Firestore) {
    this.getUsersWithProcesses();

  }


  async loadRegister(usuario: any, procesos: any[]): Promise<boolean> {
    console.log('Iniciando carga de datos para el usuario:', usuario);
    try {
      const coleccionUser = collection(this.firestore, 'users');

      const queryUser = query(
        coleccionUser,
        where('identification', '==', usuario.identificacion)
      );

      const querySnapshot = await getDocs(queryUser);

      let userDocId: string | null = null;
      if (querySnapshot.empty) {


        (await setDoc(doc(coleccionUser, usuario.identificacion), { identification: usuario?.identificacion, email: usuario?.correo, name: usuario?.nombres, phoneNumber: usuario?.celular }));
        userDocId = usuario.identificacion;
      } else {
        userDocId = querySnapshot.docs[0].id;
      }
      procesos.forEach(async (proceso) => {

        const coleccionUserCreated = collection(this.firestore, `users/${userDocId}/processes`)
        let document = doc(coleccionUserCreated, proceso.radicado)
        await setDoc(document, proceso);
      });
      return true;

    } catch (error) {
      console.error("Error buscando usuario:", error);
      return false;
    }
  }

  async getUsersWithProcesses() {
    try {
      const usersRef = collection(this.firestore, 'users');
      const usersSnapshot = await getDocs(usersRef);
      usersSnapshot.docs.forEach(async (userDoc) => {
        const processesRef = collection(
          this.firestore,
          `users/${userDoc.id}/processes`
        );

        const processesSnapshot = await getDocs(processesRef);
        processesSnapshot.docs.forEach(processDoc => {
          this.usersWithProcesses.push({
            id: processDoc.id,
            ...processDoc.data(),
            user: userDoc.data()

          });

        });
      });
    } catch (error) {
      console.error('Error obteniendo usuarios y procesos:', error);
      throw error;
    }
  }

  getUsersWithProcessesData() {
    return this.usersWithProcesses;
  }
}
