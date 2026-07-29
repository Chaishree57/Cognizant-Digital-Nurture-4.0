import { CommonModule } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs";
import { Store } from "@ngrx/store";
import { CourseCardComponent } from "../../components/course-card/course-card.component";
import { Course } from "../../models/course.model";
import { loadCourses } from "../../store/course/course.actions";
import { selectAllCourses, selectCoursesError, selectCoursesLoading } from "../../store/course/course.selectors";

@Component({
  selector: "app-course-list",
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCardComponent],
  templateUrl: "./course-list.component.html",
  styleUrl: "./course-list.component.css"
})
export class CourseListComponent implements OnInit {
  private store = inject(Store);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  courses$: Observable<Course[]> = this.store.select(selectAllCourses);
  loading$: Observable<boolean> = this.store.select(selectCoursesLoading);
  error$: Observable<string | null> = this.store.select(selectCoursesError);

  searchTerm = "";
  selectedCourseId: number | null = null;

  ngOnInit(): void {
    // Dispatch the NgRx action - the CourseEffects will call the HTTP
    // service, then the reducer/selectors update this components view.
    this.store.dispatch(loadCourses());

    this.searchTerm = this.route.snapshot.queryParamMap.get("search") || "";
  }

  trackByCourseId(index: number, course: Course): number {
    // Without trackBy, Angular would destroy/recreate every DOM node in
    // the list whenever the array reference changes. trackBy lets Angular
    // match items by id and only patch the ones that actually changed.
    return course.id;
  }

  onSearch(): void {
    this.router.navigate(["courses"], { queryParams: { search: this.searchTerm } });
  }

  onEnroll(courseId: number): void {
    console.log("Enrolling in course:", courseId);
    this.selectedCourseId = courseId;
  }

  goToDetail(course: Course): void {
    this.router.navigate(["courses", course.id]);
  }
}
