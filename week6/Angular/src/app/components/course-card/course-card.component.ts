import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from "@angular/core";
import { Course } from "../../models/course.model";
import { CreditLabelPipe } from "../../pipes/credit-label.pipe";
import { HighlightDirective } from "../../directives/highlight.directive";
import { EnrollmentService } from "../../services/enrollment.service";

@Component({
  selector: "app-course-card",
  standalone: true,
  imports: [CommonModule, CreditLabelPipe, HighlightDirective],
  templateUrl: "./course-card.component.html",
  styleUrl: "./course-card.component.css"
})
export class CourseCardComponent implements OnChanges {
  @Input() course!: Course;
  @Output() enrollRequested = new EventEmitter<number>();

  isExpanded = false;

  private enrollmentService = inject(EnrollmentService);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["course"]) {
      console.log("Previous course:", changes["course"].previousValue);
      console.log("Current course:", changes["course"].currentValue);
    }
  }

  get cardClasses() {
    // A getter keeps the template free of inline object literals -
    // easier to read and easier to unit test in isolation.
    return {
      "card--enrolled": this.isEnrolled,
      "card--full": this.course?.credits >= 4,
      expanded: this.isExpanded
    };
  }

  get borderStyle() {
    const colorMap: Record<string, string> = {
      passed: "green",
      failed: "red",
      pending: "grey"
    };
    return { "border-left-color": colorMap[this.course?.gradeStatus] || "grey" };
  }

  get isEnrolled(): boolean {
    return this.enrollmentService.isEnrolled(this.course?.id);
  }

  toggleExpanded(): void {
    this.isExpanded = !this.isExpanded;
  }

  onEnrollClick(): void {
    this.enrollmentService.enroll(this.course.id);
    this.enrollRequested.emit(this.course.id);
  }
}
