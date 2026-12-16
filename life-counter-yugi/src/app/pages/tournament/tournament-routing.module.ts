import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TournamentPage } from './tournament.page';

const routes: Routes = [
  {
    path: '',
    component: TournamentPage,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TournamentPageRoutingModule {}
