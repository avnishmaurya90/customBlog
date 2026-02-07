import { useEffect, useState } from "react";
import { useBlogs } from "../context/BlogContext"
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";
export default function EditBlog() {
    const { updateBlog, blogs } = useBlogs();
    const navigate = useNavigate();
    const { currentUser } = useAuth()
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        title: '',
        category: '',
        content: '',
        status: ''
    });
    useEffect(() => {
        if (blogs.length) {
            setLoading(false);
        }
    }, [blogs]);
    const blog = blogs.find(b => String(b.id) === String(id));
    useEffect(() => {
        if (!blog) return;
        if (blog.authorId !== currentUser.uid) {
            alert("You are not allowed to edit this blog");
            navigate("/dashboard");
            return;
        }
        setForm({
            title: blog.title,
            category: blog.category,
            content: blog.content,
            isPublished: blog.isPublished,
        });
    }, [blog, currentUser, navigate])
    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!form.title || !form.category || !form.content) {
            alert("All fields are required");
            return;
        }
        await updateBlog(blog.id, {
            title: form.title,
            category: form.category,
            content: form.content,
            isPublished: form.isPublished,
            status: form.status,
        });
        navigate("/");
    }
    if (loading) return <Loader />;
    return (
        <div className="container create-blog">
            <h2>Create Blog</h2>
            <form onSubmit={handleUpdate}>
                <input className="input" placeholder="Blog Title" value={form.title} name="title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
                <select className="input" value={form.category} name="category" onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="">Select Category</option>
                    <option value="Tech">Tech</option>
                    <option value="Life">Life</option>
                </select>
                <textarea className="textarea" placeholder="Write your blog..." value={form.content} name="content" onChange={(e) => setForm({ ...form, content: e.target.value })}></textarea>

                <select className="input" name="status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="">Select Status</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
                <button className="btn submit-btn">Update Blog</button>
            </form>
        </div>
    )
}