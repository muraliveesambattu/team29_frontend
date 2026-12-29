import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: 'users',
    initialState: ["Ram", "Ravi", "Sam", "Murali"],
    reducers: {
        deleteUserAction: (state, action) => {
            return state.filter((usr) => usr !== action.payload)
        }
    }
})

export default userSlice.reducer;
export const { deleteUserAction } = userSlice.actions