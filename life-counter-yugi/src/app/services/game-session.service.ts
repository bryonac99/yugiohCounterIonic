import { Injectable } from '@angular/core';

export type PlayerId = 1 | 2;

export interface GameSessionState {
  player1LifePoints: string;
  player2LifePoints: string;
  isTwoPlayerMode: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class GameSessionService {
  private state: GameSessionState = {
    player1LifePoints: '8000',
    player2LifePoints: '8000',
    isTwoPlayerMode: true,
  };

  get currentState(): GameSessionState {
    return { ...this.state };
  }

  getLifePoints(playerId: PlayerId): string {
    return playerId === 1 ? this.state.player1LifePoints : this.state.player2LifePoints;
  }

  setLifePoints(playerId: PlayerId, value: string): void {
    this.state = playerId === 1
      ? { ...this.state, player1LifePoints: value }
      : { ...this.state, player2LifePoints: value };
  }

  setTwoPlayerMode(isTwoPlayerMode: boolean): void {
    this.state = { ...this.state, isTwoPlayerMode };
  }

  resetScores(): void {
    this.state = {
      ...this.state,
      player1LifePoints: '8000',
      player2LifePoints: '8000',
    };
  }
}
