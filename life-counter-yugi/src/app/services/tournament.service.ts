import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type MatchResult = '2-1' | '2-0' | '0-2' | '1-2' | '1-1';

export interface TournamentMatch {
  id: number;
  result: MatchResult | null;
}

export interface TournamentState {
  isActive: boolean;
  matches: TournamentMatch[];
}

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  private readonly stateSubject = new BehaviorSubject<TournamentState>({
    isActive: false,
    matches: [],
  });

  readonly state$ = this.stateSubject.asObservable();

  get currentState(): TournamentState {
    return this.stateSubject.value;
  }

  startNewTournament(): void {
    this.stateSubject.next({
      isActive: true,
      matches: [{ id: 1, result: null }],
    });
  }

  addMatch(): boolean {
    const current = this.currentState;
    if (!current.isActive || current.matches.length >= 6) {
      return false;
    }

    const nextId = current.matches.length
      ? Math.max(...current.matches.map((match) => match.id)) + 1
      : 1;

    this.stateSubject.next({
      ...current,
      matches: [...current.matches, { id: nextId, result: null }],
    });
    return true;
  }

  setMatchResult(matchId: number, result: MatchResult | null): void {
    const allowedResults: MatchResult[] = ['2-1', '2-0', '0-2', '1-2', '1-1'];
    if (result !== null && !allowedResults.includes(result)) {
      return;
    }

    const current = this.currentState;
    this.stateSubject.next({
      ...current,
      matches: current.matches.map((match) =>
        match.id === matchId ? { ...match, result } : match
      ),
    });
  }
}
