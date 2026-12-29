import { createSlice } from "@reduxjs/toolkit";

const studentsSlice = createSlice({
    name: 'students',
    initialState: ['Student1', 'Student2', 'Student3']
})

export default studentsSlice.reducer