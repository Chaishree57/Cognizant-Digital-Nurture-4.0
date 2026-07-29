import { CanDeactivateFn } from "@angular/router";

// Any component using this guard must implement this interface
export interface CanComponentDeactivate {
  canDeactivate: () => boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  if (component.canDeactivate && !component.canDeactivate()) {
    return window.confirm("You have unsaved changes. Leave?");
  }
  return true;
};
