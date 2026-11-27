
class Employee {
   
    empName: string
    empID: number
    empAge: number
    private empSalary: number
    static companyName ="ABC"

    constructor(name:string, id:number, age:number, salary:number){
        this.empName= name
        this.empID = id
        this.empAge = age
        this.empSalary= salary 
    }

displayInformation(){
    console.log(this.empName, this.empAge, this.empID, this.empSalary);
}

static greeting(){
    console.log("Welcome to ", Employee.companyName)
}

}

const emp = new Employee("Marija", 1110, 43, 67000)
console.log(emp.empName)
console.log(Employee.companyName)

emp.displayInformation()
Employee.greeting()


class Department extends Employee{

    dept: string

    constructor(name:string, age:number, id:number, salary:number, deptid:string){
        super(name, id, age, salary)
        this.dept=deptid
    }

    displayEmployeeInfo(){
        this.displayInformation()
        console.log(this.dept)

    }
}

const dept = new Department ("Marija", 1110, 43, 67000, "IT")
dept.displayEmployeeInfo()


const dept1 = new Department ("Marija", 1110, 43, 67000, "HR")
dept1.displayEmployeeInfo()





