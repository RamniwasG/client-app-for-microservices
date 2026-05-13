import { useEffect, useState } from "react";

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [post, setPost] = useState('');
    const [comment, setComment] = useState('');


    const fetchPosts = async () => {
        try {
            const response = await fetch('http://localhost:4002/posts');
            const data = await response.json();
            setPosts(Object.values(data));
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const resp = await fetch('http://localhost:4000/add-post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title: post })
            });
            if(resp.status === 200) {
                setPost('');
                fetchPosts();
            }
        } catch (error) {
            console.error('Error creating post:', error);
        }
    }

    const addComment = async (e, postId) => {
        e.preventDefault();
        try {
            const resp = await fetch(`http://localhost:4001/posts/${postId}/comments/add-new`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ content: comment })
            });
            if(resp.status === 200) {
                setComment('');
                fetchPosts();
            }
        } catch (error) {
            console.error('Error adding comment:', error);
        }
    }

    const renderComment = (comment) => {
        if(comment.status === 'approved') {
            return comment.content;
        } else if(comment.status === 'rejected') {
            return 'This comment has been rejected';
        } else {
            return 'This comment is awaiting moderation';
        }
    }

    return (
        <div>
            <h1 className="text-xl font-bold">Add new post</h1>
            <div className="">
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
                            Title
                        </label>
                        <input 
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                            name="post"
                            type="text" 
                            value={post} 
                            onChange={(e) => setPost(e.target.value)} 
                            placeholder="Enter post title" 
                        />
                    </div>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                        Add Post
                    </button>
                </form>
            </div>
            <br/><br/>
            <h1 className='text-2xl font-bold mb-4'>Posts</h1>
            {posts.length === 0 && <p>No posts available.</p>}
            <div className="flex gap-3 mb-3">
                {posts.map(post => (
                    <div key={post.id} className="border p-4 mb-4 rounded">
                        <h2 className="text-xl font-bold">{post.title}</h2>
                        <h1 className="m-2">Comments</h1>
                        <div className="flex gap-3">
                            {post.comments && post.comments.map(comment => (
                                <div key={post.id + comment.id} className="border p-2 mb-2 rounded">
                                    <p><span className={`text-sm text-gray-500 ${comment.status === 'approved' ? 'text-green-500' : comment.status === 'rejected' ? 'text-red-500' : 'text-yellow-500'}`}>{renderComment(comment)}</span></p>
                                </div>
                            ))}
                        </div>
                        <form onSubmit={(e) => addComment(e, post.id)} className="mt-4">
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={`comment-${post.id}`}>
                                    Add Comment
                                </label>
                                <input 
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    name="comment" 
                                    value={comment} 
                                    onChange={(e) => setComment(e.target.value)} 
                                    type="text" 
                                    placeholder="Enter comment" 
                                />
                            </div>
                            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit"
                            >
                                Add Comment
                            </button>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Posts;