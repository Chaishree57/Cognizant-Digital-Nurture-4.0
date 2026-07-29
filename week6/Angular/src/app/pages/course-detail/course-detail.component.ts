import { CommonModule } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { CourseService } from "../../services/course.service";
import { Course } from "../../models/course.model";

@Component({
  selector: "app-course-detail",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./course-detail.component.html",
  styleUrl: "./course-detail.component.css"
})
export class CourseDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);

  course: Course | undefined;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.course = this.courseService.getCourseByIdSync(id);
  }
}
