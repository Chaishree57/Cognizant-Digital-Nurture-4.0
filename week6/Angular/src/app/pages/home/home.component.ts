import { CommonModule } from "@angular/common";
import { Component, OnDestroy, OnInit, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CourseService } from "../../services/course.service";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css"
})
export class HomeComponent implements OnInit, OnDestroy {
  private courseService = inject(CourseService);

  portalName = "Student Course Portal";
  isPortalActive = true;
  message = "";
  searchTerm = "";
  enrolledCount = 3;
  gpa = 3.8;

  get coursesAvailable(): number {
    return this.courseService.getCoursesSync().length;
  }

  ngOnInit(): void {
    // ngOnInit fires once after inputs are set - good place for data fetching
    console.log("HomeComponent initialised - courses loaded");
  }

  ngOnDestroy(): void {
    console.log("HomeComponent destroyed");
  }

  onEnrollClick(): void {
    this.message = "Enrollment opened!";
  }

  // [property] (one-way, component -> DOM) simply reflects a component
  // value onto the DOM. [(ngModel)] (two-way, DOM <-> component) also
  // listens for DOM changes and writes them back into the component.
}
