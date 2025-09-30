import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface VideoState {
  currentTime: number;
  maxProgressPercent: number;
}

const initialState: VideoState = {
  currentTime: 0,
  maxProgressPercent: 0,
};

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    setCurrentTimeR: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
    setMaxProgressPercentR: (state, action: PayloadAction<number>) => {
      state.maxProgressPercent = action.payload;
    },
  },
});

export const { setCurrentTimeR, setMaxProgressPercentR } = videoSlice.actions;
export default videoSlice.reducer;
