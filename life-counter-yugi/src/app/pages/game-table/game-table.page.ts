import { Component, OnInit } from '@angular/core';
import { GameSessionService } from '../../services/game-session.service';

@Component({
  selector: 'app-game-table',
  templateUrl: './game-table.page.html',
  styleUrls: ['./game-table.page.scss'],
})
export class GameTablePage implements OnInit {
  defaultScore = false;
  isTwoPlayerMode = true;

  constructor(private readonly gameSessionService: GameSessionService) {}

  ngOnInit(): void {
    this.isTwoPlayerMode = this.gameSessionService.currentState.isTwoPlayerMode;
  }

  onPlayerModeChange(event: Event): void {
    const checked = (event as CustomEvent<{ checked?: unknown }>).detail?.checked;

    if (typeof checked === 'boolean') {
      this.setPlayerMode(checked);
    }
  }

  setPlayerMode(isTwoPlayerMode: boolean): void {
    this.isTwoPlayerMode = isTwoPlayerMode;
    this.gameSessionService.setTwoPlayerMode(isTwoPlayerMode);
  }

  resetScore(): void {
    this.defaultScore = !this.defaultScore;
  }
}
