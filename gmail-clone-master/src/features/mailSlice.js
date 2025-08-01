import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sendMessageIsOpen: false,
};

const mailSlice = createSlice({
  name: 'mail',
  initialState,
  reducers: {
    openSendMessage: (state) => {
      state.sendMessageIsOpen = true;
    },
    closeSendMessage: (state) => {
      state.sendMessageIsOpen = false;
    },
  },
});

// ✅ Correct named export
export const { openSendMessage, closeSendMessage } = mailSlice.actions;

// ✅ Correct selector export
export const selectSendMessageIsOpen = (state) => state.mail.sendMessageIsOpen;

// ✅ Default reducer export
export default mailSlice.reducer;
