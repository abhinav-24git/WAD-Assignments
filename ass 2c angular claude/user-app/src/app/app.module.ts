import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent }       from './app.component';
import { NavbarComponent }    from './components/navbar/navbar.component';
import { RegisterComponent }  from './components/register/register.component';
import { LoginComponent }     from './components/login/login.component';
import { ProfileComponent }   from './components/profile/profile.component';
import { AuthGuard, GuestGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '',          redirectTo: 'register', pathMatch: 'full' },
  { path: 'register',  component: RegisterComponent, canActivate: [GuestGuard] },
  { path: 'login',     component: LoginComponent,    canActivate: [GuestGuard] },
  { path: 'profile',   component: ProfileComponent,  canActivate: [AuthGuard]  },
  { path: '**',        redirectTo: 'register' }
];

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    RegisterComponent,
    LoginComponent,
    ProfileComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
