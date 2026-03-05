import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appCompleted]',
  standalone: true
})
export class CompletedDirective implements OnChanges {

  @Input() appCompleted = false;

  constructor(private el: ElementRef) {}

  ngOnChanges() {

    if (this.appCompleted) {
      this.el.nativeElement.style.textDecoration = 'line-through';
      this.el.nativeElement.style.color = 'gray';
    } else {
      this.el.nativeElement.style.textDecoration = 'none';
      this.el.nativeElement.style.color = 'black';
    }

  }
}