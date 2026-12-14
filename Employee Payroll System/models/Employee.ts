import { Department, EmployeeType } from "./enums";
import { Entity, Payable, Printable } from "./interfaces";
import { FullTimeEmployee } from "./FullTimeEmployee";
import { PartTimeEmployee } from "./PartTimeEmployee";
import { ContractorEmployee } from "./ContractorEmployee";

export type EmployeeData =
    | {
    type: EmployeeType.FullTime;
    id: number;
    name: string;
    department: Department;
    monthlySalary: number;
    bonus: number;
}
    | {
    type: EmployeeType.PartTime;
    id: number;
    name: string;
    department: Department;
    hoursWorked: number;
    hourlyRate: number;
}
    | {
    type: EmployeeType.Contractor;
    id: number;
    name: string;
    department: Department;
    projectFee: number;
};

export abstract class Employee implements Entity, Payable, Printable {
    public abstract readonly type: EmployeeType;

    constructor(
        public readonly id: number,
        public readonly name: string,
        public readonly department: Department
    ) {}

    public abstract calculatePay(): number;

    public toReport(): string {
        return `${this.id} ${this.name} | ${this.department} | ${this.formatCurrency(this.calculatePay())} EGP`;
    }

    protected formatCurrency(amount: number): string {
        return amount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    }

    public static create(data: EmployeeData): Employee {
        switch (data.type) {
            case EmployeeType.FullTime:
                return new FullTimeEmployee(
                    data.id,
                    data.name,
                    data.department,
                    data.monthlySalary,
                    data.bonus
                );
            case EmployeeType.PartTime:
                return new PartTimeEmployee(
                    data.id,
                    data.name,
                    data.department,
                    data.hoursWorked,
                    data.hourlyRate
                );
            case EmployeeType.Contractor:
                return new ContractorEmployee(
                    data.id,
                    data.name,
                    data.department,
                    data.projectFee
                );
        }
    }
}