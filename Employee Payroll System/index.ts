import { Department, EmployeeType } from "./models/enums";
import { Employee, EmployeeData } from "./models/Employee";
import { Repository } from "./models/Repository";
import { Payroll } from "./models/Payroll";
const seedData: EmployeeData[] = [
    {
        type: EmployeeType.FullTime,
        id: 1,
        name: "Mona",
        department: Department.Engineering,
        monthlySalary: 28000,
        bonus: 2000,
    },
    {
        type: EmployeeType.PartTime,
        id: 2,
        name: "Karim",
        department: Department.Sales,
        hoursWorked: 130,
        hourlyRate: 70,
    },
    {
        type: EmployeeType.Contractor,
        id: 3,
        name: "Youssef",
        department: Department.Engineering,
        projectFee: 40000,
    },
    {
        type: EmployeeType.FullTime,
        id: 4,
        name: "Nour",
        department: Department.HR,
        monthlySalary: 18000,
        bonus: 2000,
    },
    {
        type: EmployeeType.PartTime,
        id: 5,
        name: "Tarek",
        department: Department.Operations,
        hoursWorked: 100,
        hourlyRate: 120,
    },
    {
        type: EmployeeType.FullTime,
        id: 6,
        name: "Salma",
        department: Department.Engineering,
        monthlySalary: 22000,
        bonus: 2444.4444,
    },
];
const repo = new Repository<Employee>();
for (const data of seedData) {
    repo.add(Employee.create(data));
}
for (const employee of repo.getAll()) {
    console.log(employee.toReport());
}
const payroll = new Payroll(repo);
console.log(
    `Total payroll: ${payroll.totalPayroll().toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })} EGP`
);
const byDept = payroll.payrollByDepartment();
const deptSummary = Array.from(byDept.entries())
    .map(([dept, total]) => `${dept}: ${total.toLocaleString("en-US", { maximumFractionDigits: 2 })}`)
    .join("  ");
console.log(deptSummary);
const topEmployee = payroll.highestPaid();
console.log(
    `Highest paid: ${topEmployee.name} (${topEmployee.calculatePay().toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })} EGP)`
);
console.log("Find by ID 3:", repo.find(3)?.name);
console.log('Find by predicate "Mona":', repo.find((e) => e.name === "Mona")?.id);