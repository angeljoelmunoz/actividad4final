import { createAction, props } from '@ngrx/store';

export const incrementClick = createAction(
  '[ClickTracker] Increment Click',
  props<{ tag: string }>()
);

export const resetClicks = createAction('[ClickTracker] Reset Clicks');