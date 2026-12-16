import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { TimerService } from '../../services/timer.service';

@Component({
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.scss'],
})
export class TimerComponent implements OnDestroy {
  minutes = 50;
  seconds = 0;
  isRunning = false;
  settingsOpen = false;
  configuredMinutes = 50;
  settingsError = '';
  private readonly timerSubscription: Subscription;

  constructor(private readonly timerService: TimerService) {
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

  openSettings(): void {
    this.configuredMinutes = this.timerService.currentState.durationSeconds / 60;
    this.settingsError = '';
    this.settingsOpen = true;
  }

  saveSettings(): void {
    if (!this.timerService.setDurationMinutes(Number(this.configuredMinutes))) {
      this.settingsError = 'Enter a whole number between 1 and 120.';
      return;
    }

    this.settingsOpen = false;
    this.settingsError = '';
  }

  ngOnDestroy(): void {
    this.timerSubscription.unsubscribe();
  }
}
