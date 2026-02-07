import { useNavigate, useParams } from "react-router-dom"
import { useBlogs } from "../context/BlogContext";
import { useAuth } from "../context/AuthContext";

export default function BlogDetail() {
    const { id } = useParams();
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const { removeBlog, blogs } = useBlogs();
    const blog = blogs.find((b) => String(b.id) === String(id))
    const handleDelete = () => {
        removeBlog(blog.id);
        navigate("/");
    };
    if (!blog) {
        return (
            <div className="container section blog-detail">
                <p>Loading blog...</p>
            </div>
        );
    }
    const isAuthor = blog.authorId === currentUser?.uid;
    return (
        <div className="container section blog-detail">


            <div className="blog-detail-header">
                <h1 className="blog-title">{blog.title}</h1>
                <div className="blog-meta-row">
                    <span className="meta">{blog.category}</span>
                    <span className="meta">{blog.authorName}</span>
                    <span className="meta">{blog.createdAt}</span>
                    <span className="badge badge-published">{blog.status}</span>
                </div>
            </div>


            <div className="card blog-content">
                <p>
                    {blog.content}
                </p>


            </div>
            {isAuthor &&
                <div className="blog-detail-actions">
                    <button className="btn" onClick={() => navigate(`/edit/${id}`)}>Edit</button>
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>

                </div>
            }
        </div>
    )
}