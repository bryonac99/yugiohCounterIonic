import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface TimerState {
  durationSeconds: number;
  remainingSeconds: number;
  isRunning: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TimerService {
  private readonly initialDurationSeconds = 50 * 60;
  private readonly stateSubject = new BehaviorSubject<TimerState>({
    durationSeconds: this.initialDurationSeconds,
    remainingSeconds: this.initialDurationSeconds,
    isRunning: false,
  });

  readonly state$ = this.stateSubject.asObservable();
  private intervalId?: ReturnType<typeof setInterval>;

  get currentState(): TimerState {
    return this.stateSubject.value;
  }

  start(): void {
    const current = this.currentState;
    if (current.isRunning || current.remainingSeconds <= 0) {
      return;
    }

    this.stateSubject.next({ ...current, isRunning: true });
    this.intervalId = setInterval(() => {
      const state = this.currentState;
      const remainingSeconds = Math.max(0, state.remainingSeconds - 1);

      this.stateSubject.next({
        ...state,
        remainingSeconds,
        isRunning: remainingSeconds > 0,
      });

      if (remainingSeconds === 0) {
        this.clearInterval();
      }
    }, 1000);
  }

  pause(): void {
    if (!this.currentState.isRunning) {
      return;
    }

    this.clearInterval();
    this.stateSubject.next({ ...this.currentState, isRunning: false });
  }

  reset(): void {
    this.clearInterval();
    const state = this.currentState;
    this.stateSubject.next({
      ...state,
      remainingSeconds: state.durationSeconds,
      isRunning: false,
    });
  }

  setDurationMinutes(minutes: number): boolean {
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 120) {
      return false;
    }

    this.clearInterval();
    const durationSeconds = minutes * 60;
    this.stateSubject.next({
      durationSeconds,
      remainingSeconds: durationSeconds,
      isRunning: false,
    });
    return true;
  }

  private clearInterval(): void {
    if (this.intervalId !== undefined) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }
}
