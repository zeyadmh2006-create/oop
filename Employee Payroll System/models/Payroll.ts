import { Department } from "./enums";
import { Employee } from "./Employee";
import { Repository } from "./Repository";
export class Payroll {
    constructor(private readonly repository: Repository<Employee>) {}

    public totalPayroll(): number {
        return this.repository
            .getAll()
            .reduce((sum, employee) => sum + employee.calculatePay(), 0);
    }
    public payrollByDepartment(): Map<Department, number> {
        const totals = new Map<Department, number>([
            [Department.Engineering, 0],
            [Department.HR, 0],
            [Department.Sales, 0],
            [Department.Operations, 0],
        ]);
        for (const employee of this.repository.getAll()) {
            const current = totals.get(employee.department) ?? 0;
            totals.set(employee.department, current + employee.calculatePay());
        }

        return totals;
    }
    public highestPaid(): Employee {
        const employees = this.repository.getAll();
        if (employees.length === 0) {
            throw new Error("No employees in repository.");
        }
        return employees.reduce((top, current) =>
            current.calculatePay() > top.calculatePay() ? current : top
        );
    }
}