import React from "react";

import BookDetails from "./Components/BookDetails";
import BlogDetails from "./Components/BlogDetails";
import CourseDetails from "./Components/CourseDetails";

function App() {

    const showBooks = true;
    const showBlogs = true;
    const showCourses = true;

    let bookComponent;

    if (showBooks) {

        bookComponent = <BookDetails />;

    } else {

        bookComponent = <h2>No Books Available</h2>;

    }

    return (

        <div style={{ textAlign: "center" }}>

            <h1>Blogger Application</h1>

            {bookComponent}

            {

                showBlogs ?

                    <BlogDetails />

                    :

                    <h2>No Blogs Available</h2>

            }

            {

                showCourses &&

                <CourseDetails />

            }

        </div>

    );

}

export default App;