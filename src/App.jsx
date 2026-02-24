import React, { useState } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import PostsView from './featers/posts/PostsView';


const App = () => {
  const [bookToEdit, setBookToEdit] = useState(null);
  const handleEdit = (book)=> {
  setBookToEdit(book)
  }
  const handleCancelEdit = (book)=> {
  setBookToEdit(null)
  }
  return (
    <div>
      <h1>App</h1>
      <PostsView/>
      <BookList onHandleEdit={handleEdit}/>
      <BookForm bookToEdit={bookToEdit} onCancel={handleCancelEdit}/>
    </div>
  );
};

export default App;