import React from "react";

function BlogDetails() {

    const blogs = [
        { id: 1, title: "React Hooks", writer: "Alice" },
        { id: 2, title: "NodeJS Guide", writer: "David" },
        { id: 3, title: "CSS Tricks", writer: "Emily" }
    ];

    return (

        <div>

            <h2>Blog Details</h2>

            <ul>

                {

                    blogs.map((blog) => (

                        <li key={blog.id}>
                            <b>{blog.title}</b> - {blog.writer}
                        </li>

                    ))

                }

            </ul>

        </div>

    );

}

export default BlogDetails;