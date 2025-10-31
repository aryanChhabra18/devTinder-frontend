// import { createSlice } from "@reduxjs/toolkit";

// const requestSlice = createSlice({
//     name:"requests",
//     initialState:null,
//     reducers:{
//         addRequests:(state,action)=> action.payload,
//         removeRequest: (state,action)=>{
//             const newArr = state.filter(r=>r._id != action.payload)
//             return newArr
//         }

//     }
// })

// export const { addRequests, removeRequest } = requestSlice.actions;
// export default requestSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

const requestSlice = createSlice({
    name: "requests",
    initialState: [], // changed from null
    reducers: {
        addRequests: (state, action) => action.payload,
        removeRequest: (state, action) => state.filter(r => r._id !== action.payload),
    }
});

export const { addRequests, removeRequest } = requestSlice.actions;
export default requestSlice.reducer;
