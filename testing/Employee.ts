class Employee1 {
    empName: string;
    empId: number;
    empAge: number;
    private empSalary: number;

    static companyName = "ABC";

    constructor(
        name: string,
        id: number,
        age: number,
        salary: number
    ) {
        this.empName = name;
        this.empId = id;
        this.empAge = age;
        this.empSalary = salary;
    }

    displayInformation() {
        console.log(
            this.empName,
            this.empAge,
            this.empId,
            this.empSalary
        );
    }
}

const emp1 = new Employee1("Raj", 101, 24, 100000);

emp1.displayInformation();