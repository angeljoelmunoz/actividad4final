import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { incrementClick } from '../store/click.actions';

@Directive({
  selector: '[clickTracker]',
  standalone: true
})
export class ClickTrackerDirective implements OnInit {
  @Input() trackingTag!: string;

  constructor(
    private elementRef: ElementRef,
    private store: Store
  ) { }

  ngOnInit(): void {
    if (!this.trackingTag) {
      console.warn('ClickTracker: trackingTag no definido');
    }
  }

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    if (this.trackingTag) {
      console.log(`Click registrado en: ${this.trackingTag}`);
      
      this.store.dispatch(incrementClick({ tag: this.trackingTag }));
      
      this.elementRef.nativeElement.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.elementRef.nativeElement.style.transform = 'scale(1)';
      }, 150);
    }
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.elementRef.nativeElement.style.cursor = 'pointer';
  }
}