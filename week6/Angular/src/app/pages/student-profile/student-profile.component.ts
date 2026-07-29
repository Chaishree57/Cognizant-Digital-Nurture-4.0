import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { EnrollmentService } from "../../services/enrollment.service";

@Component({
  selector: "app-student-profile",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./student-profile.component.html",
  styleUrl: "./student-profile.component.css"
})
export class StudentProfileComponent {
  private enrollmentService = inject(EnrollmentService);

  get enrolledCourses() {
    return this.enrollmentService.getEnrolledCourses();
  }
}
