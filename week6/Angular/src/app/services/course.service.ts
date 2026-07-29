import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError, map, retry, tap } from "rxjs/operators";
import { Course } from "../models/course.model";

const API_URL = "http://localhost:3000/courses";

// providedIn: root makes this a singleton, shared across the whole app
@Injectable({ providedIn: "root" })
export class CourseService {
  private http = inject(HttpClient);

  // Hardcoded fallback data (used before HTTP wiring / for quick demos)
  private courses: Course[] = [
    { id: 1, name: "Data Structures", code: "CS101", credits: 4, gradeStatus: "passed" },
    { id: 2, name: "Operating Systems", code: "CS102", credits: 3, gradeStatus: "pending" },
    { id: 3, name: "Database Management", code: "CS103", credits: 4, gradeStatus: "failed" },
    { id: 4, name: "Computer Networks", code: "CS104", credits: 3, gradeStatus: "pending" },
    { id: 5, name: "Web Development", code: "CS105", credits: 2, gradeStatus: "passed" }
  ];

  /** Synchronous, in-memory list (used by HomeComponent stats and unit tests) */
  getCoursesSync(): Course[] {
    return this.courses;
  }

  getCourseByIdSync(id: number): Course | undefined {
    return this.courses.find((c) => c.id === id);
  }

  addCourseSync(course: Course): void {
    this.courses.push(course);
  }

  /** HTTP-backed calls against json-server (Hands-On 8) */
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(API_URL).pipe(
      tap((courses) => console.log("Courses loaded:", courses.length)), // side effect only, never mutate here
      map((courses) => courses.filter((c) => c.credits > 0)),
      retry(2),
      catchError((err) => {
        console.error(err);
        return throwError(() => new Error("Failed to load courses. Please try again."));
      })
    );
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${API_URL}/${id}`);
  }

  createCourse(course: Omit<Course, "id">): Observable<Course> {
    return this.http.post<Course>(API_URL, course);
  }

  updateCourse(id: number, course: Partial<Course>): Observable<Course> {
    return this.http.put<Course>(`${API_URL}/${id}`, course);
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }
}
