import { HeaderToolbarComponent } from 'src/app/components/header-toolbar/header-toolbar.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CalculatorComponent } from '../calculator/calculator.component';
import { PlayButtonsComponent } from '../play-buttons/play-buttons.component';
import { TimerComponent } from '../timer/timer.component';

@NgModule({
  declarations: [HeaderToolbarComponent, CalculatorComponent, PlayButtonsComponent, TimerComponent],
  imports: [CommonModule, FormsModule, IonicModule],
  exports: [HeaderToolbarComponent, CalculatorComponent, PlayButtonsComponent, TimerComponent]
})
export class SharedModule { }
