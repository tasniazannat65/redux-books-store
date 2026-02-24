import { configureStore } from "@reduxjs/toolkit";
import bookReducer from "../featers/books/bookSlice";
import  postReducer  from "../featers/posts/postSlice";

const store = configureStore({
    reducer: {
        booksR: bookReducer,
        posts: postReducer
    }
})
export default store;