import { ref, get, onValue, push, set, update, remove } from "firebase/database";
import { db } from "./firebase";

export const subscribeBlogs = (setBlogs, setLoading) => {
    const blogRef = ref(db, "blogs");

    const unsubscribe = onValue(blogRef, (snapshot) => {
        if (!snapshot.exists()) {
            setBlogs([]);
            setLoading(false);
            return;
        }

        const data = snapshot.val();
        const blogsArray = Object.keys(data).map((id) => ({
            id,
            ...data[id],
        }));

        setBlogs(blogsArray);
        setLoading(false);
    });

    return unsubscribe;
};

export const fetchBlogsOnce = async () => {
    const blogRef = ref(db, "blogs");
    const snapshot = await get(blogRef);

    if (!snapshot.exists()) return [];

    const data = snapshot.val();
    return Object.keys(data).map((id) => ({
        id,
        ...data[id],
    }));
};
export const createBlog = async (blogData, user) => {
    const blogRef = push(ref(db, "blogs"));
    await set(blogRef, {
        ...blogData,
        authorId: user.uid,
        authorEmail: user.email,
        status: blogData.status || "draft",
        likes: [],
        authorName: user.displayName,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    });
};
export const editBlog = async (id, data) => {
    const cleanData = Object.fromEntries(
        Object.entries({
            ...data,
            updatedAt: Date.now(),
        }).filter(([_, value]) => value !== undefined)
    );

    await update(ref(db, `blogs/${id}`), cleanData);
};
export const publishBlog = async (blogId) => {
    await update(ref(db, `blogs/${blogId}`), {
        status: "published",
    });
};

export const deleteBlog = async (id) => {
    await remove(ref(db, `blogs/${id}`));
};

export const toggleLike = async (blogId, userId, currentLikes = []) => {
    const likes = Array.isArray(currentLikes) ? currentLikes : [];

    const updatedLikes = likes.includes(userId)
        ? likes.filter((id) => id !== userId)
        : [...likes, userId];

    await update(ref(db, `blogs/${blogId}`), {
        likes: updatedLikes,
    });
};
