import { exampleFormControls } from "src/app/Models/Example Model/exampleModel";
import { FormControls } from "src/app/Models/FormControl/formcontrol";

export class exampleControl {
  private exampleFormFields: FormControls[];
  constructor(formControls: exampleFormControls, IsUpdate: boolean) {
    this.exampleFormFields = [
      //   {
      //     name: "Company_file",
      //     label: "Select File",
      //     placeholder: "",
      //     type: "file",
      //     value: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [".xls, .xlsx, .csv"],
      //     functions: {
      //       onChange: "selectedFile",
      //     },
      //   },

      {
        name: "employee_code",
        label: "Employee code",
        placeholder: "emp001",
        type: "text",
        value: formControls?.employee_code,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "Employeecode is required",
          },
          {
            name:"pattern",
            message:"Employee Code should match the pattern (e.g., emp123).",
            pattern:/^emp\d{3}$/
          }
          // {
          //   name: "pattern",
          //   message: "Please Enter only text",
          //   pattern: "",
          // },
        ],
        // functions: {
        //   onKeyUp: "checkUnique",
        // },
      },
      {
        name: "employee_name",
        label: "Employee Name",
        placeholder: "Name",
        type: "text",
        value: formControls?.employee_name,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true, // needs to toogle it , when updating
        disable: false,
        Validations: [
          {
            name: "required",
            message: "Name is required!",
          },
          //   {
          //     name: "pattern",
          //     message:
          //       "Please enter password which must be between 8 and 12 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character (!@#$%^&*_=+-)",
          //     pattern:
          //       "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*_=+-]).{8,12}$",
          //   },
        ],
        // additionalData: {
        //   showPassword: false,
        //   inputType: "password",
        // },
        // functions: {
        //   onChange: "checkUnique",
        // },
      },
      //   {
      //     name: "confirmpassword",
      //     label: "Confirm Password",
      //     placeholder: "Confirm Password",
      //     type: "password",
      //     value: formControls.Password,
      //     filterOptions: "",
      //     autocomplete: "",
      //     displaywith: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [
      //       {
      //         name: "required",
      //         message: "Confirm Password required!",
      //       },
      //     ],
      //     additionalData: {
      //       showPassword: false,
      //       inputType: "password",
      //     },
      //     functions: {
      //       onChange: "ChangedPassword",
      //     },
      //   },

      //   {
      //     name: "MobileNo",
      //     label: "Mobile",
      //     placeholder: "Mobile",
      //     type: "number",
      //     value: formControls.MobileNo,
      //     filterOptions: "",
      //     autocomplete: "",
      //     displaywith: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [
      //       {
      //         name: "required",
      //         message: "Mobile is required",
      //       },
      //       {
      //         name: "pattern",
      //         message: "Please enter 10 digit mobile number",
      //         pattern: "^((\\+91-?)|0)?[0-9]{10}$",
      //       },
      //     ],
      //   },
      //   {
      //     name: "ROLEID",
      //     label: "User Role",
      //     placeholder: "User Role",
      //     type: "dropdown",
      //     value: "",
      //     filterOptions: "",
      //     autocomplete: "",
      //     displaywith: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [
      //       {
      //         name: "required",
      //       },
      //       {
      //         name: "autocomplete",
      //       },
      //       {
      //         name: "invalidAutocompleteObject",
      //         message: "Choose proper value",
      //       },
      //     ],
      //     functions: {},
      //     additionalData: {
      //       isIndeterminate: false,
      //       isChecked: false,
      //     },
      //   },
      //   {
      //     name: "LocationcontrolHandler",
      //     label: "Location",
      //     placeholder: "Location",
      //     type: "multiselect",
      //     value: "",
      //     filterOptions: "",
      //     autocomplete: "",
      //     displaywith: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [
      //       {
      //         name: "required",
      //       },
      //       {
      //         name: "invalidAutocompleteObject",
      //         message: "Choose proper value",
      //       },
      //       {
      //         name: "autocomplete",
      //       },
      //     ],
      //     functions: {
      //       onToggleAll: "toggleSelectAll",
      //     },
      //     additionalData: {
      //       showNameAndValue: true,
      //       isIndeterminate: false,
      //       isChecked: false,
      //       support: "Location",
      //     },
      //   },
      {
        name: "Birthdate",
        label: "Birth Date",
        placeholder: "Birth Date",
        // type: "datetimerpicker",
        type: "date",
        value: formControls?.Birthdate,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "Birth date is required",
          },
        ],
        additionalData: {
          maxDate: new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            new Date().getDate()
          ),
          minDate: new Date("01 Jan 1900"),
        },
      },
      {
        name: "JoiningDate",
        label: "Joining Date",
        placeholder: "Joining Date",
        type: "date",
        value: formControls?.JoiningDate,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "Dateofjoining is required",
          },
          {
            name: "invalidAge",
            message: "Employee's age should be greater than 18 year's old",
          },
        ],
        additionalData: {
          maxDate: new Date(
            new Date().getFullYear() + 18,
            new Date().getMonth(),
            new Date().getDate()
          ),
          minDate: new Date("01 Jan 1900"),
        },
      },
      //   {
      //     name: "StartDateRange",
      //     label: "DateRangeDetails",
      //     placeholder: "DateRange Details",
      //     type: "daterangpicker",
      //     value: "",
      //     filterOptions: "",
      //     autocomplete: "",
      //     displaywith: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [],
      //     additionalData: {
      //       support: "EndDateRange",
      //     },
      //   },

      //   {
      //     name: "meetingtime",
      //     label: "Meeting Time",
      //     placeholder: "Birth Date",
      //     type: "time",
      //     value: "",
      //     filterOptions: "",
      //     autocomplete: "",
      //     displaywith: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [],
      //     additionalData: {
      //       maxDate: new Date(
      //         new Date().getFullYear() - 18,
      //         new Date().getMonth(),
      //         new Date().getDate()
      //       ),
      //       minDate: new Date("01 Jan 1900"),
      //     },
      //   },
      {
        name: "Department",
        label: "Department",
        placeholder: "Department",
        type: "dropdown",
        value: formControls?.Department,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "Department is required",
          },
          // {
          //   name: "autocomplete",
          // },
          // {
          //   name: "invalidAutocompleteObject",
          //   message: "Choose proper value",
          // },
          //   {
          //     name: "email",
          //     message: "Enter Valid Email ID!",
          //   },
        ],
        additionalData: {
          // isIndeterminate: false,
          // isChecked: false,
          // support: "Department",
          // showNameAndValue: false,
        },
        functions: {
          onOptionSelect: "onDepartmentChange",
        },
      },
      {
        name: "Designation",
        label: "Designation",
        placeholder: "Designation",
        type: "dropdown",
        value: formControls?.Designation,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "Designation is required..",
          },
        ],
        additionalData: {
          // isIndeterminate: false,
          // isChecked: false,
          // support: "Designation",
          // showNameAndValue: false,
        },
      },
      {
        name: "State",
        label: "State",
        placeholder: "State",
        type: "dropdown",
        value: formControls?.State,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "State is required..",
          },
        ],
        additionalData: {
          // isIndeterminate: false,
          // isChecked: false,
          // support: "State",
          // showNameAndValue: false,
        },
        functions: {
          onOptionSelect: "onStateChange",
        },
      },
      {
        name: "City",
        label: "City",
        placeholder: "City",
        type: "dropdown",
        value: formControls?.City,
        filterOptions: "",
        autocomplete: "",
        displaywith: "",
        generatecontrol: true,
        disable: false,
        Validations: [
          {
            name: "required",
            message: "City is required..",
          },
        ],
        additionalData: {
          // isIndeterminate: false,
          // isChecked: false,
          // support: "City",
          // showNameAndValue: false,
        },
      },

      //   {
      //     name: "ActiveFlag",
      //     label: "Active Flag",
      //     placeholder: "",
      //     type: "toggle",
      //     value: "",
      //     generatecontrol: true,
      //     disable: false,
      //     Validations: [],
      //   },

      //   ---------------Add support Controllers at last -----------------------
      // {
      //   name: "Location",
      //   label: "",
      //   placeholder: "Multi Locations Access",
      //   type: "",
      //   value: "",
      //   filterOptions: "",
      //   autocomplete: "",
      //   generatecontrol: false,
      //   disable: false,
      //   Validations: [
      //     {
      //       name: "required",
      //     },
      //   ],
      // },
      // {
      //   name: "Department",
      //   label: "",
      //   placeholder: "Multi Locations Access",
      //   type: "",
      //   value: "",
      //   filterOptions: "",
      //   autocomplete: "",
      //   generatecontrol: false,
      //   disable: false,
      //   Validations: [
      //     {
      //       name: "required",
      //     },
      //   ],
      // },
      // {
      //   name: "Designation",
      //   label: "",
      //   placeholder: "Multi Locations Access",
      //   type: "",
      //   value: "",
      //   filterOptions: "",
      //   autocomplete: "",
      //   generatecontrol: false,
      //   disable: false,
      //   Validations: [
      //     {
      //       name: "required",
      //     },
      //   ],
      // },
      // {
      //   name: "State",
      //   label: "",
      //   placeholder: "Multi Locations Access",
      //   type: "",
      //   value: "",
      //   filterOptions: "",
      //   autocomplete: "",
      //   generatecontrol: false,
      //   disable: false,
      //   Validations: [
      //     {
      //       name: "required",
      //     },
      //   ],
      // },
      // {
      //   name: "City",
      //   label: "",
      //   placeholder: "Multi Locations Access",
      //   type: "",
      //   value: "",
      //   filterOptions: "",
      //   autocomplete: "",
      //   generatecontrol: false,
      //   disable: false,
      //   Validations: [
      //     {
      //       name: "required",
      //     },
      //   ],
      // },
      //   {
      //     name: "EndDateRange",
      //     label: "",
      //     placeholder: "end Date",
      //     type: "",
      //     value: "",
      //     filterOptions: "",
      //     autocomplete: "",
      //     generatecontrol: false,
      //     disable: true,
      //     Validations: [
      //       {
      //         name: "",
      //       },
      //     ],
      //   },
    ];
  }

  getFormControls() {
    return this.exampleFormFields;
  }
}
