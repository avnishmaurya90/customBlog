import { useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext"
import { useBlogs } from "../context/BlogContext";
import Loader from "./Loader";

export default function BlogList() {
    const { blogs, publish, likeBlog, loading } = useBlogs()
    const BLOG_PER_PAGE = 6;
    const [currentPage, setCurrentPage] = useState();

    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: '',
        category: ''
    })
    const { title, category } = form;
    useEffect(() => {
        if (blogs.length) {

        }
    }, [blogs]);

    const visibleBlogs = useMemo(() => {
        return blogs.filter((blog) => {
            const canView =
                blog.status === "published" ||
                (currentUser && blog.authorId === currentUser.uid);

            const matchesTitle =
                !form.title ||
                blog.title.toLowerCase().includes(form.title.toLowerCase());

            const matchesCategory =
                !form.category || blog.category === form.category;

            return canView && matchesTitle && matchesCategory;
        });
    }, [blogs, form, currentUser]);
    useEffect(() => {
        setCurrentPage(1);
    }, [form.title, form.category]);
    const truncateWords = (text, limit) => {
        if (!text) return "";
        const words = text.split(" ");
        return words.length > limit
            ? words.slice(0, limit).join(" ") + "..."
            : text;
    }
    const totalPages = Math.ceil(visibleBlogs.length / BLOG_PER_PAGE);
    const paginationBlogs = visibleBlogs.slice(
        (currentPage - 1) * BLOG_PER_PAGE, currentPage * BLOG_PER_PAGE
    )
    const handleShare = async (blog) => {
        const shareUrl = `${window.location.origin}/blog/${blog.id}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: blog.title,
                    text: blog.content.slice(0, 100),
                    url: shareUrl,
                });
            } catch (error) {
                console.log("Share cancelled");
            }
        } else {
            await navigator.clipboard.writeText(shareUrl);
            alert("Link copied to clipboard!");
        }
    };
    if (loading) return <Loader />;
    return (
        <section className="container blog-page">
            <div className="filters">
                <input className="input" placeholder="Search blogs..." value={form.title} name="title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
                <select className="input" name="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} >
                    <option value="">All Categories</option>
                    <option value="Tech">Tech</option>
                    <option value="Life">Life</option>
                </select>
            </div>
            <div className="blog-grid">
                {paginationBlogs.map((blog) => {
                    const isAuthor = blog.authorId === currentUser?.uid;

                    const hasLiked = blog.likes?.includes(currentUser?.uid);
                    return (
                        <article className="blog-card" key={blog.id}>
                            <h3>{blog.title}</h3>
                            <p className="meta">{blog.category}</p>
                            <p className="desc">
                                {truncateWords(blog.content, 50)}
                            </p>

                            <div className="blog-actions">
                                <button
                                    className={`btn btn-light ${hasLiked ? "liked" : ""}`}
                                    onClick={() => likeBlog(blog)}
                                >
                                    {hasLiked ? "💔 Dislike" : "❤️ Like"} ({blog.likes?.length || 0})
                                </button>
                                {/* <button className="btn btn-light">🔖 Bookmark</button> */}
                                {isAuthor && blog.status === "draft" && (
                                    <button onClick={() => publish(blog.id)}>
                                        Publish
                                    </button>
                                )}


                                <button className="btn btn" onClick={() => handleShare(blog)}>🔗 Share</button>
                                <button className="btn btn" onClick={() => { navigate(`/blog/${blog.id}`) }}>View</button>
                            </div>
                        </article>
                    )
                }
                )}

            </div>
            <div className="pagination">
                <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>Prev</button>
                {
                    [...Array(totalPages)].map((_, index) => (
                        <button key={index}
                            className={`page-btn ${currentPage === index + 1 ? "active" : ""}`}
                        >{index + 1}</button>
                    ))
                }

                <button
                    className="page-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                >
                    Next
                </button>
            </div>
        </section>

    )
}