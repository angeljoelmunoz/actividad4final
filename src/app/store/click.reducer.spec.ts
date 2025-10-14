import { clickReducer, initialState } from './click.reducer';
import { addClick } from './click.actions';

describe('Click Reducer', () => {
    it('should return initial state', () => {
        const action = { type: 'Unknown' } as any;
        const state = clickReducer(undefined, action);
        expect(state).toEqual(initialState);
    });

    it('should increment count on addClick', () => {
        const action = addClick({ tags: 'test' });
        const state = clickReducer(initialState, action);

        expect(state.count).toBe(1);
        expect(state.tags).toContain('test');
    });

    it('should handle multiple clicks', () => {
        let state = clickReducer(initialState, addClick({ tags: 'first' }));
        state = clickReducer(state, addClick({ tags: 'second' }));

        expect(state.count).toBe(2);
        expect(state.tags).toEqual(['first', 'second']);
    });
});