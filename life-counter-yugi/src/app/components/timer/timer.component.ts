import { Component, Input, OnDestroy } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { TimerService } from '../../services/timer.service';

@Component({
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.scss'],
})
export class TimerComponent implements OnDestroy {
  @Input() rotate = false;

  minutes = 50;
  seconds = 0;
  isRunning = false;
  private readonly timerSubscription: Subscription;

  constructor(
    private readonly timerService: TimerService,
    private readonly alertController: AlertController,
  ) {
    this.timerSubscription = this.timerService.state$.subscribe((state) => {
      this.minutes = Math.floor(state.remainingSeconds / 60);
      this.seconds = state.remainingSeconds % 60;
      this.isRunning = state.isRunning;
    });
  }

  startTimer(): void {
    this.timerService.start();
  }

  pauseTimer(): void {
    this.timerService.pause();
  }

  resetTimer(): void {
    this.timerService.reset();
  }

  async openSettings(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Timer settings',
      message: 'Enter a whole number between 1 and 120 minutes.',
      inputs: [
        {
          name: 'duration',
          type: 'number',
          value: this.timerService.currentState.durationSeconds / 60,
          min: 1,
          max: 120,
          attributes: {
            inputmode: 'numeric',
            min: '1',
            max: '120',
            step: '1',
          },
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Save',
          role: 'confirm',
          handler: (data) => {
            const durationMinutes = Number(data?.duration);
            // Returning false keeps the prompt open when the value is invalid.
            return this.timerService.setDurationMinutes(durationMinutes);
          },
        },
      ],
    });

    await alert.present();
  }

  ngOnDestroy(): void {
    this.timerSubscription.unsubscribe();
  }
}
