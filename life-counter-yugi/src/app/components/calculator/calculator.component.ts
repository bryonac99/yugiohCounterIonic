import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss'],
})
export class CalculatorComponent implements OnInit {
  result = '0';

  @Input() operation = '';
  @Input() oldResult = '';

  @Output() onBack = new EventEmitter<boolean>();
  @Output() onChangeResult = new EventEmitter<string>();

  num1 = ['1', '2', '3'];
  num2 = ['4', '5', '6'];
  num3 = ['7', '8', '9'];

  constructor() {}

  ngOnInit(): void {}

  appendToResult(number: string): void {
    if (this.result === '0') {
      this.result = '';
    }

    this.result += number;
  }

  cancelResult(): void {
    if (this.result === '0') {
      this.onBack.emit(true);
    } else if (this.result.length === 1) {
      this.result = '0';
    } else {
      this.result = this.result.slice(0, -1);
    }
  }

  setResult(): void {
    const enteredValue = Number(this.result);
    const currentValue = Number(this.oldResult);
    const newResult = this.operation === 'minus'
      ? currentValue - enteredValue
      : currentValue + enteredValue;

    this.onChangeResult.emit(newResult.toString());
    this.onBack.emit(true);
  }
}
