import { configureStore } from '@reduxjs/toolkit'
import playlistReducer from './playlist.js'

const store = configureStore({
    reducer:{
        playlist : playlistReducer,
    },
});

export default store