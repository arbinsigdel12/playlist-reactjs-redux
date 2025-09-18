import { createSlice } from "@reduxjs/toolkit";

const initialState={
    songs :[],
    filter:'all',
};

const playlistSlice = createSlice({
    name:'playlist',
    initialState,
    reducers:{
        addSong : (state,action) =>{
            state.songs.push({
                id:Date.now(),
                title:action.payload.title,
                artist:action.payload.artist,
                favorite: false
            })
        },

        removeSong : (state,action)=>{
            state.songs=state.songs.filter((songs)=>songs.id !== action.payload);
        },

        toggleFavorite :(state,action)=>{
            const song = state.songs.find((s)=>s.id ===action.payload);
            if (song){
                song.favorite = !song.favorite;
            }
        },

        setFilter : (state,action) => {
            state.filter = action.payload;
        },
    }
});

export const{addSong,removeSong,toggleFavorite,setFilter}=playlistSlice.actions;

export default playlistSlice.reducer;