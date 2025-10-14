import { Directive, ElementRef, OnInit, Input, Inject, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { addClick } from '../store/click.actions';

@Directive({
  selector: '[appClickTracker]',
  standalone: true
})
export class ClickTrackerDirective implements OnInit {

  @Input() trackingTags: string = '';

  private el = inject(ElementRef);
  private store = inject(Store);

  ngOnInit() {
    this.el.nativeElement.addEventListener('click', () => {
      console.log('Click tracked with tags:', this.trackingTags);
      this.store.dispatch(addClick({ tags: this.trackingTags }));
    });
  }
}