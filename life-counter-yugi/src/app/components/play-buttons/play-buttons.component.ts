import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { GameSessionService, PlayerId } from '../../services/game-session.service';

@Component({
  selector: 'app-play-buttons',
  templateUrl: './play-buttons.component.html',
  styleUrls: ['./play-buttons.component.scss'],
})
export class PlayButtonsComponent implements OnInit, OnChanges {
  result = '8000';
  scoreVisible = true;
  operation = '';
  isFlipping = false;
  coin = '';
  coinOpened = false;
  coinOpened1 = false;
  diceOpened = false;
  diceOpened1 = false;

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

  flipCoin(): void {
    this.isFlipping = true;
    setTimeout(() => {
      this.isFlipping = false;
      this.showResult();
    }, 1000);
  }

  showResult(): void {
    const randomNumber = Math.random();
    this.result = randomNumber < 0.5 ? 'Testa' : 'Croce';
  }

  coinToss(rotate: boolean): void {
    const buttonId = rotate ? 'coin1' : 'coin';
    this.coinOpened = buttonId === 'coin';
    this.coinOpened1 = buttonId === 'coin1';
    const coinButton = document.getElementById(buttonId);

    if (coinButton) {
      coinButton.classList.add('rotate-animation');
      setTimeout(() => coinButton.classList.remove('rotate-animation'), 1000);
    }

    this.coin = this.getRandomInt(2) === 0 ? 'heads' : 'tails';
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
    const buttonId = rotate ? 'dice1' : 'dice';
    this.diceOpened = buttonId === 'dice';
    this.diceOpened1 = buttonId === 'dice1';
    const numbers = [1, 2, 3, 4, 5, 6];
    const animationDuration = 30;
    const animationIterations = 5;
    const diceResult = document.getElementById(buttonId);

    if (diceResult) {
      for (let i = 0; i < animationIterations * numbers.length; i++) {
        setTimeout(() => {
          const randomNumberIndex = Math.floor(Math.random() * numbers.length);
          diceResult.innerText = numbers[randomNumberIndex].toString();
        }, i * animationDuration);
      }

      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * numbers.length);
        diceResult.innerText = numbers[randomIndex].toString();
      }, animationIterations * numbers.length * animationDuration);
    }
  }
}
