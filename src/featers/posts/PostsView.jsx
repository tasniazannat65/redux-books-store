import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './postSlice';

const PostsView = () => {
    const {isLoading, error, posts} = useSelector((state)=> state.posts)
    const dispatch = useDispatch()
    useEffect(()=>{
    dispatch(fetchPosts())
    },[])
    return (
        <div>
            <h2>Post View</h2>
            {isLoading && <h3>Loading....</h3>}
            {error && <h3>{error}</h3>}
            {posts && posts.map((post)=> {
                return <article>
                    <h5>{post.title}</h5>
                    <p>{post.body}</p>
                </article>
            })}
        </div>
    );
};

export default PostsView;