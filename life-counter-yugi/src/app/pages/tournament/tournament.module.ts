import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../../components/shared-module/shared-module.module';
import { TournamentPageRoutingModule } from './tournament-routing.module';
import { TournamentPage } from './tournament.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    SharedModule,
    TournamentPageRoutingModule,
  ],
  declarations: [TournamentPage],
})
export class TournamentPageModule {}
