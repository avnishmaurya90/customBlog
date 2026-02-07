import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"
import { useBlogs } from "../context/BlogContext";
import { useEffect, useMemo, useState } from "react";
import Loader from "./Loader";

export default function Dashboard() {
    const { currentUser } = useAuth();
    const { blogs, removeBlog, likeBlog, loading } = useBlogs(); 
    const navigate = useNavigate();
    useEffect(() => {
        if (blogs.length) {
           
        }
    }, [blogs]);
    const visibleBlogs = blogs.filter(
        (blog) => blog.status === 'published' || blog.authorId === currentUser?.uid
    )
    const status = useMemo(() => {
        const myBlogs = blogs.filter(b => b.authorId === currentUser?.uid)
        return {
            total: myBlogs.length,
            published: myBlogs.filter(b => b.status === 'published').length,
            draft: myBlogs.filter(b => b.status === 'draft').length,

        }
    }, [blogs, currentUser])
    const totalLikes = blogs.reduce(
        (sum, blog) => sum + (blog.likes?.length || 0),
        0
    );
    const userName = currentUser?.displayName || currentUser?.email?.split("@")[0] || "Guest";
    if (loading) return <Loader />;
    return (
        <div className="container section dashboard">
            <div className="flex-between mb-3">
                <div>
                    <h2>Dashboard</h2>
                    <p className="meta">Welcome back, {userName}👋</p>
                </div>
            </div>
            <div className="grid dashboard-stats">
                <div className="card text-center">
                    <h3>{status.total}</h3>
                    <p className="meta">Total Blogs</p>
                </div>

                <div className="card text-center">
                    <h3>{status.published}</h3>
                    <p className="meta">Published</p>
                </div>

                <div className="card text-center">
                    <h3>{status.draft}</h3>
                    <p className="meta">Drafts</p>
                </div>

                <div className="card text-center">
                    <h3>{totalLikes}</h3>
                    <p className="meta">Total Likes</p>
                </div>
            </div>

            <div className="mt-3">
                <h3 className="mb-2">Your Blogs</h3>
                {visibleBlogs.map((blog) => {
                    const isAuthor = blog.authorId === currentUser?.uid;
                    return (
                        <div className="card dashboard-blog" key={blog.id}>
                            <div className="flex-between">
                                <div>
                                    <h4>{blog.title}</h4>
                                    <p className="meta">
                                        {blog.category} • {blog.createdAt}
                                        <span className="badge badge-published ml-1">{blog.status}</span>
                                    </p>
                                </div>

                                <div className="dashboard-actions">
                                    <button className="btn btn-light" onClick={() => { navigate(`/blog/${blog.id}`) }}>View</button>
                                    {isAuthor && <>
                                        <button className="btn " onClick={() => { navigate(`/edit/${blog.id}`) }}>Edit</button>
                                        <button className="btn btn-danger" onClick={() => removeBlog(blog.id)}>Delete</button>
                                    </>
                                    }
                                </div>
                            </div>
                        </div>
                    )
                })}




            </div>

        </div>
    )
}