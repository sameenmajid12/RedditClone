import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Popular } from './features/popular/popular';
import { Profile } from './features/profile/profile';
import { Settings } from './features/settings/settings';
import { Create } from './features/create/create';
import { PostPage } from './features/post-page/post-page';
import { CommunityPage } from './features/community-page/community-page';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'home',
        component: Home,
      },
      {
        path: 'popular',
        component: Popular,
      },
      {
        path: 'profile',
        component: Profile,
      },
      { path: 'create', component: Create },
      {
        path: 'settings',
        component: Settings,
      },
      {
        path:'post/:id',
        component:PostPage
      },
      {
        path:'community/:id',
        component:CommunityPage
      }
    ],
  },
];
