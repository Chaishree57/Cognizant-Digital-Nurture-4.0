import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideMockStore, MockStore } from "@ngrx/store/testing";
import { provideRouter } from "@angular/router";
import { By } from "@angular/platform-browser";
import { CourseListComponent } from "./course-list.component";
import { Course } from "../../models/course.model";

describe("CourseListComponent (NgRx-connected)", () => {
  let fixture: ComponentFixture<CourseListComponent>;
  let store: MockStore;

  const mockCourses: Course[] = [
    { id: 1, name: "Data Structures", code: "CS101", credits: 4, gradeStatus: "passed" }
  ];

  const initialState = {
    course: { courses: mockCourses, loading: false, error: null }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseListComponent],
      providers: [provideMockStore({ initialState }), provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseListComponent);
    store = TestBed.inject(MockStore);
    fixture.detectChanges();
  });

  it("should render course cards from the initial store state", () => {
    const cards = fixture.debugElement.queryAll(By.css("app-course-card"));
    expect(cards.length).toBe(1);
  });

  it("should show a loading indicator when loading is true", () => {
    store.setState({ course: { courses: [], loading: true, error: null } });
    fixture.detectChanges();

    const loadingText = fixture.debugElement.query(By.css("p"));
    expect(loadingText.nativeElement.textContent).toContain("Loading courses");
  });
});
