import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.scss'],
})
export class TimerComponent implements OnDestroy {
  minutes = 5;
  seconds = 0;
  isRunning = false;
  private intervalId: any;
  private remainingSeconds = 300;

  constructor() {
    this.updateDisplay();
  }

  private updateDisplay(): void {
    this.minutes = Math.floor(this.remainingSeconds / 60);
    this.seconds = this.remainingSeconds % 60;
  }

  startTimer(): void {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;
    this.intervalId = setInterval(() => {
      if (this.remainingSeconds > 0) {
        this.remainingSeconds--;
        this.updateDisplay();
      } else {
        this.pauseTimer();
      }
    }, 1000);
  }

  pauseTimer(): void {
    if (!this.isRunning) {
      return;
    }

    this.isRunning = false;
    clearInterval(this.intervalId);
  }

  resetTimer(): void {
    this.pauseTimer();
    this.remainingSeconds = 300;
    this.updateDisplay();
  }

  openSettings(): void {
    console.log('Apri impostazioni timer');
    // qui puoi aggiungere la logica per aprire la pagina delle impostazioni
  }

  ngOnDestroy(): void {
    this.pauseTimer();
  }
}
