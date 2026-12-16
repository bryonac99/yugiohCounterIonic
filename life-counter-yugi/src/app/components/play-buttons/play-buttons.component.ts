import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { GameSessionService, PlayerId } from '../../services/game-session.service';

@Component({
  selector: 'app-play-buttons',
  templateUrl: './play-buttons.component.html',
  styleUrls: ['./play-buttons.component.scss'],
})
export class PlayButtonsComponent implements OnInit, OnChanges, OnDestroy {
  result = '8000';
  scoreVisible = true;
  operation = '';
  coin = '';
  coinOpened = false;
  coinOpened1 = false;
  diceOpened = false;
  diceOpened1 = false;
  isCoinAnimating = false;
  isDiceAnimating = false;
  diceValue = 1;

  private coinAnimationTimeout?: ReturnType<typeof setTimeout>;
  private diceAnimationInterval?: ReturnType<typeof setInterval>;
  private diceAnimationTimeout?: ReturnType<typeof setTimeout>;

  @Input() defaultScore = false;
  @Input() playerId: PlayerId = 1;
  @Input() rotate = false;
  @Input() calculatorOpened = false;

  constructor(private readonly gameSessionService: GameSessionService) {}

  ngOnInit(): void {
    this.result = this.gameSessionService.getLifePoints(this.playerId);
  }

  ngOnChanges(changes: SimpleChanges): void {
    const scoreReset = changes['defaultScore'];
    if (scoreReset && !scoreReset.firstChange) {
      this.resetScore();
    }
  }

  minusClick(): void {
    this.calculatorOpened = true;
    this.scoreVisible = false;
    this.operation = 'minus';
  }

  plusClick(): void {
    this.calculatorOpened = true;
    this.scoreVisible = false;
    this.operation = 'plus';
  }

  calculatorClosed(): void {
    this.calculatorOpened = false;
    this.scoreVisible = true;
  }

  halfPoints(): void {
    this.result = (Number(this.result) / 2).toString();
    this.saveLifePoints();
  }

  resetScore(): void {
    this.result = '8000';
    this.saveLifePoints();
  }

  resultChanged(value: string): void {
    this.result = value;
    this.saveLifePoints();
  }

  private saveLifePoints(): void {
    this.gameSessionService.setLifePoints(this.playerId, this.result);
  }

  coinToss(rotate: boolean): void {
    if (this.isCoinAnimating) {
      return;
    }

    this.coinOpened = !rotate;
    this.coinOpened1 = rotate;
    this.coin = '';
    this.isCoinAnimating = true;

    this.coinAnimationTimeout = setTimeout(() => {
      this.coin = this.getRandomInt(2) === 0 ? 'HEADS' : 'TAILS';
      this.isCoinAnimating = false;
      this.coinAnimationTimeout = undefined;
    }, 1200);
  }

  getRandomInt(max: number): number {
    return Math.floor(Math.random() * max);
  }

  back(coin: string): void {
    if (coin === 'coin') {
      this.coinOpened = false;
    } else {
      this.coinOpened1 = false;
    }
  }

  backDice(dice: string): void {
    if (dice === 'dice') {
      this.diceOpened = false;
    } else {
      this.diceOpened1 = false;
    }
  }

  diceRoll(rotate: boolean): void {
    if (this.isDiceAnimating) {
      return;
    }

    this.diceOpened = !rotate;
    this.diceOpened1 = rotate;
    this.isDiceAnimating = true;
    this.diceValue = this.getRandomInt(6) + 1;

    this.diceAnimationInterval = setInterval(() => {
      this.diceValue = this.getRandomInt(6) + 1;
    }, 75);

    this.diceAnimationTimeout = setTimeout(() => {
      if (this.diceAnimationInterval !== undefined) {
        clearInterval(this.diceAnimationInterval);
        this.diceAnimationInterval = undefined;
      }

      this.diceValue = this.getRandomInt(6) + 1;
      this.isDiceAnimating = false;
      this.diceAnimationTimeout = undefined;
    }, 1050);
  }

  ngOnDestroy(): void {
    if (this.coinAnimationTimeout !== undefined) {
      clearTimeout(this.coinAnimationTimeout);
    }
    if (this.diceAnimationInterval !== undefined) {
      clearInterval(this.diceAnimationInterval);
    }
    if (this.diceAnimationTimeout !== undefined) {
      clearTimeout(this.diceAnimationTimeout);
    }
  }
}
