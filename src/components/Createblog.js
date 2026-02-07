import { useState } from "react";
import { useBlogs } from "../context/BlogContext"

export default function CreateBlog() {
    const { addBlog } = useBlogs();
    const [form, setForm] = useState({
        title: '',
        category: '',
        content: ''         
    });
    const submitContent = (status)=>  async(e) => {
        e.preventDefault();
        await addBlog({
            ...form,
            status,
        });
         setForm({
            title: '',
            category: '',
            content: ''
        })
    }

    return (
        <div className="container create-blog">
            <h2>Create Blog</h2>
            <form>
                <input className="input" placeholder="Blog Title" value={form.title} name="title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
                <select className="input" name="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="">Select Category</option>
                    <option value="Tech">Tech</option>
                    <option value="Life">Life</option>
                </select>

                <textarea className="textarea" placeholder="Write your blog..." value={form.content} name="content" onChange={(e) => setForm({ ...form, content: e.target.value })}></textarea>

                <div className="form-actions">
                    <button className="btn btn-light" onClick={submitContent('draft')}>Draft</button>
                    <button className="btn btn-primary" onClick={submitContent('published')}>Publish</button>
                </div>
            </form>
        </div>
    )
}