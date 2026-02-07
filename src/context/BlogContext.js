import { useAuth } from "./AuthContext";
import { useContext, useEffect, useState, createContext } from "react";
import { subscribeBlogs, createBlog, publishBlog, editBlog, deleteBlog, toggleLike, } from '../firebase/blogService'
const BlogContext = createContext();
export const BlogProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const unsubscribe = subscribeBlogs(setBlogs, setLoading);
        return () => {
            unsubscribe();
        };
    }, []);
    const fetchBlogs = async () => {
        setLoading(false);
        const data = subscribeBlogs();
        setBlogs(data);
        setLoading(true)
    }
    const addBlog = async (blogData) => {
        await createBlog(blogData, currentUser);
    };
    const publish = async (blogId) => {
        await publishBlog(blogId);
    };
    const updateBlog = async (blogId, updatedData) => {
        await editBlog(blogId, updatedData);
    };
    const removeBlog = async (blogId) => {
        await deleteBlog(blogId);
    };
    const likeBlog = async (blog) => {
        if (!currentUser) {
            alert("Please login to like this blog");
            return;
        }
        await toggleLike(blog.id, currentUser.uid, blog.likes);
    };



    return (
        <BlogContext.Provider value={{ blogs, addBlog, publish, updateBlog, removeBlog, likeBlog, fetchBlogs, loading }}>
            {children}
        </BlogContext.Provider>
    )
};

export const useBlogs = () => useContext(BlogContext);