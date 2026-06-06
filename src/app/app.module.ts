// Angular Import
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// project import
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminComponent } from './theme/layout/main-authenticated/admin.component';
import { GuestComponent } from './theme/layout/no-authenticated/guest.component';
import { ConfigurationComponent } from './theme/layout/main-authenticated/configuration/configuration.component';
import { NavBarComponent } from './theme/layout/main-authenticated/nav-bar/nav-bar.component';
import { NavigationComponent } from './theme/layout/main-authenticated/navigation/navigation.component';
import { NavLeftComponent } from './theme/layout/main-authenticated/nav-bar/nav-left/nav-left.component';
import { NavRightComponent } from './theme/layout/main-authenticated/nav-bar/nav-right/nav-right.component';
import { NavSearchComponent } from './theme/layout/main-authenticated/nav-bar/nav-left/nav-search/nav-search.component';
import { ChatMsgComponent } from './theme/layout/main-authenticated/nav-bar/nav-right/chat-msg/chat-msg.component';
import { ChatUserListComponent } from './theme/layout/main-authenticated/nav-bar/nav-right/chat-user-list/chat-user-list.component';
import { FriendComponent } from './theme/layout/main-authenticated/nav-bar/nav-right/chat-user-list/friend/friend.component';
import { NavContentComponent } from './theme/layout/main-authenticated/navigation/nav-content/nav-content.component';
import { NavCollapseComponent } from './theme/layout/main-authenticated/navigation/nav-content/nav-collapse/nav-collapse.component';
import { NavGroupComponent } from './theme/layout/main-authenticated/navigation/nav-content/nav-group/nav-group.component';
import { NavItemComponent } from './theme/layout/main-authenticated/navigation/nav-content/nav-item/nav-item.component';
import { SharedModule } from './theme/shared/shared.module';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getDatabase, provideDatabase } from '@angular/fire/database';


import { AngularFireModule } from "@angular/fire/compat";
import { AngularFireDatabaseModule } from '@angular/fire/compat/database';
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { NgxLoadingModule } from 'ngx-loading';
import { NgxUiLoaderConfig, NgxUiLoaderModule, PB_DIRECTION, POSITION, SPINNER } from 'ngx-ui-loader';
import { LoadingInterceptor } from './interceptors/loader-intercpetor.interceptor';
import { CommonModule, DecimalPipe } from '@angular/common';
import { AdminAuthenticatedComponent } from './theme/layout/admin-authenticated/admin-authenticated.component';
import { NavContentAdminComponent } from './theme/layout/admin-authenticated/navigation/nav-content/nav-content-admin.component';
import { NavigationAdminComponent } from './theme/layout/admin-authenticated/navigation/navigationAdmin.component';
import { GuestAdminComponent } from './theme/layout/admin-no-authenticated/guestAdmin.component';
import { provideAuth } from '@angular/fire/auth';
import { getAuth } from 'firebase/auth';
import { ConfigurationAdminComponent } from './theme/layout/admin-authenticated/configuration/configurationAdmin.component';

const ngxUiLoaderConfig = {
  bgsColor: "#d6c3a3",
  bgsOpacity: 0.18,
  bgsSize: 55,
  blur: 8,
  delay: 0,
  fastFadeOut: true,
  fgsColor: "#d6c3a3",
  fgsSize: 75,
  gap: 28,
  masterLoaderId: "master",

  overlayBorderRadius: "0",
  overlayColor: "rgba(13, 13, 13, 0.88)",

  pbColor: "#b89b72",
  pbThickness: 4,

  hasProgressBar: true,

  text: "Cargando información legal...",
  textColor: "#faf8f3",

  maxTime: -1,
  minTime: 400
};

@NgModule({
  declarations: [
    AppComponent,
    AdminComponent,
    AdminAuthenticatedComponent,

    GuestComponent,
    GuestAdminComponent,

    ConfigurationComponent,
    ConfigurationAdminComponent,
    NavBarComponent,
    NavigationComponent,
    NavigationAdminComponent,

    NavLeftComponent,
    NavRightComponent,
    NavSearchComponent,
    ChatMsgComponent,
    ChatUserListComponent,
    FriendComponent,
    NavContentComponent,
    NavContentAdminComponent,
    NavItemComponent,
    NavCollapseComponent,
    NavGroupComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, SharedModule, FormsModule, ReactiveFormsModule, BrowserAnimationsModule,AngularFireModule,AngularFireDatabaseModule, AngularFireModule.initializeApp(environment.firebaseConfig),
    AngularFireDatabaseModule,  DecimalPipe,   NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),CommonModule
    ,
  ],
  providers: [provideHttpClient(),
    provideFirestore(() => getFirestore()),
    provideFirebaseApp(() => initializeApp(environment.firebaseConfig)),
    provideDatabase(() => getDatabase()),NgbDropdownConfig,
    provideHttpClient(
      withInterceptorsFromDi(),
    ),
     provideAuth(() =>
      getAuth()
    ),
    {provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true},
    DecimalPipe

  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
