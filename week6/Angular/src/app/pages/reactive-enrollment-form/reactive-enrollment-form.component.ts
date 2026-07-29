import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from "@angular/forms";
import { CanComponentDeactivate } from "../../guards/unsaved-changes.guard";

// Custom synchronous validator - disallows a "XX" prefix in course codes
export function noCourseCode(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (value && value.toString().toUpperCase().startsWith("XX")) {
    return { noCourseCode: true };
  }
  return null;
}

// Custom async validator - simulates a server check for a taken email
export function simulateEmailCheck(control: AbstractControl): Promise<ValidationErrors | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const value = (control.value as string) || "";
      resolve(value.includes("test@") ? { emailTaken: true } : null);
    }, 800);
  });
}

@Component({
  selector: "app-reactive-enrollment-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./reactive-enrollment-form.component.html",
  styleUrl: "./reactive-enrollment-form.component.css"
})
export class ReactiveEnrollmentFormComponent implements OnInit, CanComponentDeactivate {
  enrollForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.enrollForm = this.fb.group({
      studentName: ["", [Validators.required, Validators.minLength(3)]],
      studentEmail: this.fb.control("", {
        validators: [Validators.required, Validators.email],
        asyncValidators: [simulateEmailCheck]
      }),
      courseId: [null, [Validators.required, noCourseCode]],
      preferredSemester: ["Odd", Validators.required],
      agreeToTerms: [false, Validators.requiredTrue],
      additionalCourses: this.fb.array([])
    });
  }

  get additionalCourses(): FormArray {
    // A typed getter avoids repeated "as FormArray" casts scattered in the template
    return this.enrollForm.get("additionalCourses") as FormArray;
  }

  addCourse(): void {
    this.additionalCourses.push(this.fb.control("", Validators.required));
  }

  removeCourse(index: number): void {
    this.additionalCourses.removeAt(index);
  }

  onSubmit(): void {
    console.log("enrollForm.value:", this.enrollForm.value); // excludes disabled controls
    console.log("enrollForm.getRawValue():", this.enrollForm.getRawValue()); // includes all controls
  }

  // Used by the CanDeactivate guard
  canDeactivate(): boolean {
    return !this.enrollForm.dirty;
  }
}
