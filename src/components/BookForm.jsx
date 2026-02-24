import React, { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import { useDispatch } from 'react-redux';
import { addBook, updateBook } from '../featers/books/bookSlice';

const BookForm = ({bookToEdit, onCancel}) => {
    const [book, setBook]= useState({
        title: '',
        author: '',
        price: '',
        quantity: ''
    })
    useEffect(()=>{
   if(bookToEdit){
    setBook(bookToEdit)
   }
    },[bookToEdit])
    const dispatch = useDispatch();
    const handleChange = (event)=> {
        const {name, value} = event.target;
        setBook((prevBook)=> ({...prevBook, [name]: value}))

    }
    const handleSubmit = (event)=> {
        event.preventDefault();
       if(bookToEdit){
    dispatch(updateBook(book))
       }
       else{
         dispatch(addBook({...book, id: nanoid()}))
       }
       setBook(
        {
        title: '',
        author: '',
        price: '',
        quantity: ''
    }
       )

    }
    
    return (
        <div>
            Book Form
            <form onSubmit={handleSubmit}>
                <input value={book.title} onChange={handleChange} type="text" name='title' placeholder='Title' required /> <br /> <br />
                <input value={book.author} onChange={handleChange} type="text" name='author' placeholder='Author' required /> <br /> <br />
                <input value={book.price} onChange={handleChange} type="number" name='price' placeholder='Price' required /> <br /> <br />
                <input value={book.quantity} onChange={handleChange} type="number" name='quantity' placeholder='Quantity' required /> <br /> <br />

                 <button type='submit' className='btn'>
                    {bookToEdit ? 'Update Book' : 'Add Book'}
                    
            
                    </button>
                    {bookToEdit &&  <button onClick={onCancel} type='button' className='btn'>
                    Cancel Edit
                    
            
                    </button>}

            </form>
        </div>
    );
};

export default BookForm;