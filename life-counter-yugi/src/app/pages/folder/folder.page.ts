import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GameSessionService } from '../../services/game-session.service';
import { TimerService } from '../../services/timer.service';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
})
export class FolderPage implements OnInit {
  public folder!: string;
  private readonly activatedRoute = inject(ActivatedRoute);

  constructor(
    private readonly router: Router,
    private readonly gameSessionService: GameSessionService,
    private readonly timerService: TimerService,
  ) {}

  ngOnInit(): void {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }

  startNewMatch(): void {
    // A fresh match is started only from this explicit action.
    // Moving between menu pages must leave the current session untouched.
    this.gameSessionService.resetScores();
    this.timerService.reset();
    this.router.navigateByUrl('/game-table');
  }
}
