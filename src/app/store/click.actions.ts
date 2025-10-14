import { createAction, props } from '@ngrx/store';

export const addClick = createAction(
  '[Click] Add Click',
  props<{ tags: string }>()
);