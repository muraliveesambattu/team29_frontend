import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './reducers/userSlice';
import studentsReducer from './reducers/studentsSlice';

export const store = configureStore({
    reducer: {
        users: usersReducer,
        students: studentsReducer
    }
})