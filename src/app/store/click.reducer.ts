import { createReducer, on } from '@ngrx/store';
import { addClick } from './click.actions';

export interface ClickState {
  count: number;
  tags: string[];
}

export const initialState: ClickState = {
  count: 0,
  tags: []
};

export const clickReducer = createReducer(
  initialState,
  on(addClick, (state, { tags }) => ({
    ...state,
    count: state.count + 1,
    tags: [...state.tags, tags]
  }))
);