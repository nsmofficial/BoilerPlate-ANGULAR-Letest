export class exampleFormControls {
  employee_code: string;
  employee_name: string;
  Department: string;
  State: string;
  City: string;
  JoiningDate: string;
  Designation: string;
  Birthdate:string;
  //   UserId: string;
  //   Password: string;
  //   MobileNo: string;
  //   EmailId: string;
  //   Location: string;
  //   ActiveFlag: string;
  //   UserRole: string;
  constructor(formControl: any) {
    this.JoiningDate = formControl.JoiningDate || "";
    this.Designation = formControl.Designation || "";
    this.employee_code = formControl.employee_code || "";
    this.employee_name = formControl.employee_name || "";
    this.Department = formControl.Department || "";
    this.State = formControl.State || "";
    this.City = formControl.City || "";
    this.Birthdate=formControl.Birthdate || ""
    // this.UserId = formControl.UserId || "";
    // this.Password = formControl.Password || "";
    // this.MobileNo = formControl.mobileno || "";
    // this.EmailId = formControl.EmailId || "";
    // this.Location = formControl.Location || "";
    // this.ActiveFlag = formControl.ActiveFlag || "";
  }
}
