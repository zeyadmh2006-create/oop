import { Department, EmployeeType } from "./enums";
import { Employee } from "./Employee";

export class FullTimeEmployee extends Employee {
    public readonly type = EmployeeType.FullTime;

    constructor(
        id: number,
        name: string,
        department: Department,
        private readonly monthlySalary: number,
        private readonly bonus: number
    ) {
        super(id, name, department);
    }

    public override calculatePay(): number {
        const gross = this.monthlySalary + this.bonus;
        return gross * 0.9; // minus 10% tax
    }
}