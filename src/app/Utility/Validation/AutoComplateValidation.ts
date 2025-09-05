import { ValidatorFn, AbstractControl } from "@angular/forms";
import * as moment from 'moment';
export function autocompleteStringValidator(
  validOptions: Array<string>
): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    if (validOptions.indexOf(control.value) !== -1) {
      return null; /* valid option selected */
    }
    return { invalidAutocompleteString: { value: control.value } };
  };
}

export function autocompleteObjectValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    if (typeof control.value === "string") {
      return { invalidAutocompleteObject: { value: control.value } };
    }
    return null; /* valid option selected */
  };
}

export function autocompleteemptystringObjectValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    if (control.value === "") {
      return null; /* valid empty string */
    } else if (typeof control.value === "string") {
      return { invalidAutocompleteObject: { value: control.value } };
    }
    return null; /* valid option selected */
  };
}
// export function autocompleteValidator(): ValidatorFn {
//   return (control: AbstractControl): { [key: string]: any } | null => {
//     if ( control.value.length >0) {
//       return { invalidAutocompleteObject: { value: control.value} };
//     }
//     return null; /* valid option selected */
//   };
// }

//#region to validate dropdown text
export function autocompleteValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    if (typeof control.value === "string" && control.value.length > 0) {
      return { invalidAutocomplete: { value: control.value } };
    }
    return null; /* valid option selected */
  };
}
// dateofJoining Validation function
export function validateDateOfJoining(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {        
    const dateOfBirth = new Date(control?.parent?.controls["Birthdate"]?.value);   
    const dateofJoining=new Date(control?.parent?.controls["JoiningDate"]?.value)

     if (!dateOfBirth) {
      return null
  }
    const ageInMilliseconds = dateofJoining.getTime() - dateOfBirth.getTime();
    const ageInYears = ageInMilliseconds / (365 * 24 * 60 * 60 * 1000);
    if (ageInYears < 18) {
      return { invalidAge: true, errorMessage: 'Employee must be at least 18 years old.' };
    }

    return null;
  };
}

//#endregion
