import { createReducer, on } from '@ngrx/store';
import { incrementClick, resetClicks } from './click.actions';

export interface ClickState {
  clicks: { [tag: string]: number };  
  totalClicks: number;               
}

export const initialState: ClickState = {
  clicks: {},         
  totalClicks: 0      
};


export const clickReducer = createReducer(
  initialState,
  
  
  on(incrementClick, (state, { tag }) => ({
    ...state,  
    clicks: {
      ...state.clicks,  
      [tag]: (state.clicks[tag] || 0) + 1  
    },
    totalClicks: state.totalClicks + 1  
  })),
  

  on(resetClicks, () => initialState)  
);