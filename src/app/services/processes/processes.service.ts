import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, query, orderBy, where, getDocs, doc, getDoc } from '@angular/fire/firestore';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProcessesService {
  constructor(private firestore: Firestore, private loader: NgxUiLoaderService, private authService: AuthService) {
  }


  async searchProcesses(): Promise<any[]> {
    try {
      console.log("Buscando procesos para el usuario con ID:", this.authService.idUser);
      if (!localStorage.getItem('docId')) {
        if (localStorage.getItem('token')) {
          await this.authService.login(localStorage.getItem('token')!);
        } else {
          console.warn("No se encontró un token de usuario en el almacenamiento local.");
        }
        return [];
      }
      const coleccionUser = collection(this.firestore, 'users/' + localStorage.getItem('docId') + '/processes');
      const querySnapshot = await getDocs(coleccionUser);

      return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as any));
    } catch (error) {
      console.error("Error buscando procesos:", error);
      return [];
    }
  }

  async getProcessById(processId: string): Promise<any> {
    const docId = localStorage.getItem('docId');

    if (!docId) {
      console.warn("No se encontró un token de usuario en localStorage.");
      return null;
    }

    try {
      console.log("Buscando proceso con ID:", processId, "para usuario:", docId);

      const processDocRef = doc(
        this.firestore,
        `users/${docId}/processes/${processId}`
      );

      const docSnap = await getDoc(processDocRef);

      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.warn("No se encontró el proceso con ID:", processId);
        return null;
      }

    } catch (error) {
      console.error("Error buscando proceso por ID:", error);
      return null;
    }
  }

  processExist(processId: string, userId: string): Promise<boolean> {
    return new Promise(async (resolve, reject) => {
      try {
        const docId = userId

        if (!docId) {
          console.warn("No se encontró un token de usuario en localStorage.");
          resolve(false);
          return;
        }

        const processDocRef = doc(
          this.firestore,
          `users/${docId}/processes/${processId}`
        );

        const docSnap = await getDoc(processDocRef);

        resolve(docSnap.exists());
      } catch (error) {
        console.error("Error verificando existencia del proceso:", error);
        reject(error);
      }
    });
  }

  processExistBool(processId: string, userId: string): boolean {
    let exists = false;
    this.processExist(processId, userId).then(result => {
      exists = result;
    });
    return exists;
  }



}
