
class SupportExecutive {
  constructor(name, employeeId, department, experience) {
    this.name = name;
    this.employeeId = employeeId;
    this.department = department;
    this.experience = experience;
  }

  displayInfo() {
    console.log(this.name, this.employeeId, this.department, this.experience);
  }
}

let s = new SupportExecutive("Priti", 1, "dinner", 2);
s.displayInfo();