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
    console.log('Timer settings will be available soon.');
  }

  ngOnDestroy(): void {
    this.timerSubscription.unsubscribe();
  }
}
