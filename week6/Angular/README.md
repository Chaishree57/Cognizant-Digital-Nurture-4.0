# Digital Nurture 5.0 — Angular (v20) Student Course Portal

A single Angular application implementing all 10 hands-on exercises:
components & bindings, directives & pipes, template-driven & reactive
forms, services & DI, routing & guards, HTTP + interceptors, NgRx
state management, and unit tests.

Uses Angular's modern **standalone component** API (no NgModules)
with the `application` esbuild builder — the Angular 20 default.

---

## Step-by-step: how to run this project

### 1. Install prerequisites (one-time, on your machine)
- Install **Node.js LTS 20+**: https://nodejs.org/en/download/
- Install the **Angular CLI** globally:
  ```
  npm install -g @angular/cli
  ```
- Install **json-server** globally (mock REST API for Hands-On 8):
  ```
  npm install -g json-server
  ```
- Install **VS Code** (recommended) + the *Angular Language Service*
  extension.

### 2. Unzip and install dependencies
```
cd student-course-portal
npm install
```
This reads `package.json` and installs Angular, RxJS, NgRx, and the
dev/testing tools (Karma, Jasmine, json-server) into `node_modules`.

### 3. Start the mock backend (needed for Hands-On 8 & 9 — HTTP/NgRx)
In **one terminal**, from the project root:
```
npm run mock-api
```
This runs `json-server --watch db.json --port 3000`, serving
`http://localhost:3000/courses` etc. from `db.json`. Leave this
terminal running.

### 4. Start the Angular dev server
In a **second terminal**:
```
npm start
```
(equivalent to `ng serve`). Then open **http://localhost:4200** in
your browser.

### 5. Explore the app
| Route | What you'll see |
|---|---|
| `/` | Home/dashboard — bindings, lifecycle hooks, live course count |
| `/courses` | Course list — NgRx-driven, directives, pipes, search |
| `/courses/:id` | Course detail page (route params) |
| `/profile` | Student profile (route-guarded — `authGuard`) |
| `/enroll` | Template-driven enrollment form |
| `/enroll-reactive` | Reactive form with FormArray, custom & async validators |

Open Chrome DevTools:
- **Console** — see lifecycle-hook logs (`ngOnInit`, `ngOnChanges`, etc.)
- **Network** tab — see the `Authorization` header added by the auth
  interceptor, and the lazy-loaded chunk when you first visit `/enroll`
- **Redux DevTools** extension — see NgRx actions (`[Course] Load
  Courses`, etc.) as you navigate to `/courses`

### 6. Run unit tests
```
npm test
```
(equivalent to `ng test`) — runs all `*.spec.ts` files in Karma/Jasmine
watch mode in a Chrome browser window. Press `Ctrl+C` to stop.

For a coverage report:
```
ng test --code-coverage
```
Open `coverage/index.html` in a browser afterwards.

### 7. Build for production
```
npm run build
```
Output goes to `dist/student-course-portal/`.

---

## Project structure
```
student-course-portal/
├── db.json                     # mock data for json-server (Hands-On 8)
├── package.json
├── angular.json
├── src/
│   ├── index.html, main.ts, styles.css
│   └── app/
│       ├── app.component.ts/.html/.css      # root shell (header + router-outlet)
│       ├── app.config.ts                    # providers: router, HTTP, NgRx store/effects
│       ├── app.routes.ts                    # all routes, guards, lazy loading
│       ├── models/course.model.ts
│       ├── components/
│       │   ├── header/                      # nav bar
│       │   └── course-card/                 # @Input/@Output, ngClass/ngStyle/ngSwitch, directive+pipe, spec.ts
│       ├── pages/
│       │   ├── home/                        # bindings, lifecycle hooks
│       │   ├── course-list/                 # NgRx-connected, *ngFor/trackBy, spec.ts
│       │   ├── courses-layout/               # nested route outlet
│       │   ├── course-detail/                # route params
│       │   ├── student-profile/              # guarded route
│       │   ├── enrollment-form/              # template-driven form
│       │   ├── reactive-enrollment-form/     # reactive form, FormArray, validators
│       │   ├── notification/                 # component-scoped DI example
│       │   └── not-found/                    # wildcard route
│       ├── directives/highlight.directive.ts
│       ├── pipes/credit-label.pipe.ts
│       ├── services/
│       │   ├── course.service.ts (+ .spec.ts)  # HttpClient, RxJS operators
│       │   ├── enrollment.service.ts           # service-to-service DI
│       │   ├── auth.service.ts, loading.service.ts, notification.service.ts
│       ├── guards/auth.guard.ts, unsaved-changes.guard.ts
│       ├── interceptors/auth.interceptor.ts, error-handler.interceptor.ts, loading.interceptor.ts
│       └── store/
│           ├── course/       # actions, reducer, selectors, effects
│           └── enrollment/   # actions, reducer, selectors (cross-slice selector)
```

---

## Concept answers, mapped to each Hands-On

### Hands-On 1 — Setup & First Component
- `angular.json` — CLI workspace config (build targets, budgets,
  assets). The `budgets` block under the `production` configuration
  sets `maximumWarning`/`maximumError` thresholds on bundle size, so
  the build warns/fails if the app grows past those limits.
- `tsconfig.json` / `tsconfig.app.json` — TypeScript compiler options
  for the whole workspace and the app target respectively.
- `package.json` — npm dependencies/scripts.
- `src/main.ts` — the app's entry point; calls `bootstrapApplication`
  with the root component and providers (the standalone equivalent of
  bootstrapping `AppModule`).
- `src/app/app.component.ts` — the root component (selector
  `app-root`), rendered inside `src/index.html`'s `<app-root>` tag.
- `src/index.html` — the single HTML page the whole SPA runs inside.
- Components are generated with 4 files: `.ts` (logic), `.html`
  (template), `.css` (styles), `.spec.ts` (unit test).

### Hands-On 2 — Data Binding, Lifecycle, @Input/@Output
See `home.component.ts` for all four binding types (interpolation,
property binding `[disabled]`, event binding `(click)`, two-way
binding `[(ngModel)]`) and `ngOnInit`/`ngOnDestroy` logging.
`course-card.component.ts` implements `ngOnChanges` and exposes
`@Input() course` / `@Output() enrollRequested`; `course-list` wires
them together (`[course]="c" (enrollRequested)="onEnroll($event)"`).

### Hands-On 3 — Directives & Pipes
`course-list.component.html` uses `*ngIf`/else, `*ngFor` with
`trackBy`. `course-card.component.html` uses `*ngSwitch`, `[ngClass]`,
`[ngStyle]`. `directives/highlight.directive.ts` is a custom
`@HostListener`-based attribute directive. `pipes/credit-label.pipe.ts`
is a custom `PipeTransform` pipe.

### Hands-On 4 & 5 — Forms
`pages/enrollment-form` = template-driven form (`ngForm`, `ngModel`,
built-in validators, `.ng-valid`/`.ng-invalid` CSS classes).
`pages/reactive-enrollment-form` = reactive form built with
`FormBuilder`/`FormGroup`, a custom sync validator (`noCourseCode`), a
custom async validator (`simulateEmailCheck`), and a `FormArray` for
dynamically adding/removing extra course controls.

### Hands-On 6 — Services & DI
`CourseService` and `EnrollmentService` are `providedIn: 'root'`
singletons; `EnrollmentService` injects `CourseService` (service-to-
service DI). `NotificationComponent` demonstrates a **component-level**
provider (`providers: [NotificationService]` in `@Component`), which
creates a separate instance scoped to that component subtree instead
of reusing the root singleton.

### Hands-On 7 — Routing, Guards, Lazy Loading
`app.routes.ts` defines all routes including a dynamic `:id` segment,
a nested `courses/:id` route under `CoursesLayoutComponent`, and a
wildcard `**` route (always last). Every route component is
lazy-loaded via `loadComponent: () => import(...)`, so each page is
only downloaded when first visited (check the Network tab). `authGuard`
is a `CanActivateFn` protecting `/profile` and `/enroll*`.
`unsavedChangesGuard` is a `CanDeactivateFn` protecting the reactive
enrollment form from accidental navigation away while dirty.

### Hands-On 8 — HttpClient, RxJS, Interceptors
`CourseService.getCourses()` chains `tap` (logging side effect),
`map` (filtering), `retry(2)`, and `catchError` — all from RxJS. Three
functional interceptors are registered in `app.config.ts`:
`authInterceptor` (adds a Bearer token header), `errorHandlerInterceptor`
(global 401/500 handling), and `loadingInterceptor` (drives a
`LoadingService` `BehaviorSubject` using the `finalize` operator).

### Hands-On 9 — NgRx
`store/course/` has `course.actions.ts` (`loadCourses`,
`loadCoursesSuccess`, `loadCoursesFailure`), `course.reducer.ts`
(pure `createReducer`/`on()` handlers), `course.selectors.ts`
(memoised selectors via `createFeatureSelector`/`createSelector`), and
`course.effects.ts` (the `loadCourses$` effect calling
`CourseService` and dispatching success/failure). `store/enrollment/`
adds a second state slice, including a **cross-slice selector**
(`selectEnrolledCourses`) that combines both slices. `CourseListComponent`
selects state with the `async` pipe and dispatches `loadCourses()` in
`ngOnInit`.

### Hands-On 10 — Testing
`course-card.component.spec.ts` covers component creation, `@Input`
rendering (`By.css('h3')`), `@Output` emission (`spyOn(...).emit`),
and `ngOnChanges`. `course.service.spec.ts` uses
`provideHttpClientTesting()` + `HttpTestingController` to mock HTTP
GET responses and verify error handling, calling `httpMock.verify()`
to assert no stray requests. `course-list.component.spec.ts` uses
`provideMockStore()` from `@ngrx/store/testing` to drive an NgRx-
connected component through different states (loaded vs. loading)
without running the real reducers/effects.
