import React from "react";

function CourseDetails() {

    const courses = [
        { id: 1, course: "React", duration: "30 Days" },
        { id: 2, course: "Java", duration: "45 Days" },
        { id: 3, course: "AWS", duration: "60 Days" }
    ];

    return (

        <div>

            <h2>Course Details</h2>

            <ul>

                {

                    courses.map((course) => (

                        <li key={course.id}>
                            <b>{course.course}</b> - {course.duration}
                        </li>

                    ))

                }

            </ul>

        </div>

    );

}

export default CourseDetails;