import { Routes } from '@angular/router';
import { MemberForm } from './member-form/member-form';
import { Member } from './member/member';
import { MemberDetail } from './member-detail/member-detail';
import { Dashboard } from './dashboard/dashboard';
import { Tools } from './tools/tools';
import { Articles } from './articles/articles';
import { Events } from './events/events';
import { Login } from './login/login';
import { authGuard } from '../services/auth-guard';

export const routes: Routes = [
  { path: 'member', component: Member, canActivate: [authGuard] },
  { path: 'member/:id', component: MemberDetail, canActivate: [authGuard] },
  { path: 'add-member', component: MemberForm, canActivate: [authGuard] },
  { path: 'edit-member/:id', component: MemberForm, canActivate: [authGuard] },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'tools', component: Tools, canActivate: [authGuard] },
  { path: 'articles', component: Articles, canActivate: [authGuard] },
  { path: 'events', component: Events, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' },
];