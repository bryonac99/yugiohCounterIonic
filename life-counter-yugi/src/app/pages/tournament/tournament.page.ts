import { Component, OnDestroy } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import {
  MatchResult,
  TournamentService,
  TournamentState,
} from '../../services/tournament.service';

@Component({
  selector: 'app-tournament',
  templateUrl: './tournament.page.html',
  styleUrls: ['./tournament.page.scss'],
})
export class TournamentPage implements OnDestroy {
  tournament: TournamentState = { isActive: false, matches: [] };
  private readonly subscription: Subscription;

  constructor(
    private readonly tournamentService: TournamentService,
    private readonly alertController: AlertController,
  ) {
    this.subscription = this.tournamentService.state$.subscribe((state) => {
      this.tournament = state;
    });
  }

  get completedMatches(): number {
    return this.tournament.matches.filter((match) => match.result !== null).length;
  }

  async newTournament(): Promise<void> {
    if (this.tournament.isActive) {
      const alert = await this.alertController.create({
        header: 'Start a new tournament?',
        message: 'The current tournament results will be cleared.',
        buttons: [
          { text: 'Cancel', role: 'cancel' },
          {
            text: 'New tournament',
            role: 'confirm',
            handler: () => this.tournamentService.startNewTournament(),
          },
        ],
      });
      await alert.present();
      return;
    }

    this.tournamentService.startNewTournament();
  }

  addMatch(): void {
    this.tournamentService.addMatch();
  }

  updateResult(matchId: number, result: MatchResult | null): void {
    this.tournamentService.setMatchResult(matchId, result);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
