import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './slices/todosSlice';
import filtersReducer from './slices/filtersSlice';

export const store = configureStore({
    reducer: {
        todos: todosReducer,
        filters: filtersReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'],
            },
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
