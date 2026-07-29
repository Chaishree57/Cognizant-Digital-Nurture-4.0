import { Directive, ElementRef, HostListener, Input, inject } from "@angular/core";

@Directive({
  selector: "[appHighlight]",
  standalone: true
})
export class HighlightDirective {
  private el = inject(ElementRef);

  // Configurable colour: <div appHighlight="lightblue">
  @Input() appHighlight = "yellow";

  @HostListener("mouseenter")
  onMouseEnter(): void {
    this.el.nativeElement.style.backgroundColor = this.appHighlight;
  }

  @HostListener("mouseleave")
  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = "";
  }
}
