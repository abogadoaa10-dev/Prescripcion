// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import packageInfo from '../../package.json';

export const environment = {
  appVersion: packageInfo.version,
  production: false,
  //apiUrl: 'http://127.0.0.1:5001/los-encargos-de-salomon-79854/us-central1/app/',
  apiUrl:'https://us-central1-los-encargos-de-salomon-79854.cloudfunctions.net/app/',
  firebaseConfig : {
  apiKey: "AIzaSyCC43OLB40xkNfBCknx_uS5Ta-oaE400Gw",
  authDomain: "test-alfredo-4a364.firebaseapp.com",
  projectId: "test-alfredo-4a364",
  storageBucket: "test-alfredo-4a364.firebasestorage.app",
  messagingSenderId: "961675592016",
  appId: "1:961675592016:web:da28132df7a1070835ac55",
  measurementId: "G-0Z5D9HHDTG"
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
