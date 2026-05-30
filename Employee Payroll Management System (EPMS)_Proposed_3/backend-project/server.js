const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "EPMS_MS"
});

db.connect((err) => {
    if(err){
        console.log(err);
    }else{
        console.log("MySQL Connected");
    }
});


// =============================
// AUTHENTICATION
// =============================

// SIGNUP

app.post("/api/signup", (req,res)=>{

    const {username,password} = req.body;

    const sql =
    "INSERT INTO users(username,password) VALUES (?,?)";

    db.query(sql,[username,password],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"Account Created Successfully"
        });

    });

});

// LOGIN

app.post("/api/login",(req,res)=>{

    const {username,password} = req.body;

    const sql =
    "SELECT * FROM users WHERE username=? AND password=?";

    db.query(sql,[username,password],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        if(result.length>0){

            res.json({
                token:"EPMS_TOKEN_2026",
                username:username
            });

        }else{

            res.status(401).json({
                message:"Invalid Credentials"
            });

        }

    });

});


// =============================
// DEPARTMENT
// =============================

app.post("/api/departments",(req,res)=>{

    const {
        departmentCode,
        departmentName
    } = req.body;

    const sql =
    "INSERT INTO Department VALUES (?,?)";

    db.query(
        sql,
        [departmentCode,departmentName],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Department Saved"
            });

        }
    );

});

app.get("/api/departments",(req,res)=>{

    const sql =
    "SELECT * FROM Department";

    db.query(sql,(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// =============================
// EMPLOYEE
// =============================

app.post("/api/employees", (req, res) => {

    const {
        employeeNumber,
        firstName,
        lastName,
        address,
        position,
        telephone,
        gender,
        hiredDate,
        departmentCode
    } = req.body;

    const sql = `
        INSERT INTO Employee
        (employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
        [
            employeeNumber,
            firstName,
            lastName,
            address,
            position,
            telephone,
            gender,
            hiredDate,
            departmentCode
        ],
        (err, result) => {

            if (err) {
                console.log("EMPLOYEE INSERT ERROR:", err); // 🔥 IMPORTANT
                return res.status(500).json(err);
            }

            res.json({ message: "Employee saved successfully" });
        }
    );
});

app.get("/api/employees",(req,res)=>{

    const sql =
    "SELECT * FROM Employee";

    db.query(sql,(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// =============================
// SALARY CRUD
// =============================

// GET

app.get("/api/salaries", (req, res) => {

    const sql = `
        SELECT 
            Salary.salaryId,
            Salary.employeeNumber,
            Employee.firstName,
            Employee.lastName,
            Salary.grossSalary,
            Salary.totalDeduction,
            Salary.netSalary,
            Salary.monthOfPayment
        FROM Salary
        JOIN Employee 
        ON Salary.employeeNumber = Employee.employeeNumber
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log("SALARY FETCH ERROR:", err);
            return res.status(500).json(err);
        }

        // create full name for frontend
        const formatted = result.map(row => ({
            ...row,
            employeeName: row.firstName + " " + row.lastName
        }));

        res.json(formatted);
    });

});

// INSERT

app.post("/api/salaries",(req,res)=>{

    const {
        employeeNumber,
        grossSalary,
        totalDeduction,
        monthOfPayment
    } = req.body;

    const netSalary =
        grossSalary - totalDeduction;

    const sql=`
    INSERT INTO Salary
    (
        employeeNumber,
        grossSalary,
        totalDeduction,
        netSalary,
        monthOfPayment,
        recordDate
    )
    VALUES (?,?,?,?,?,CURDATE())
    `;

    db.query(
        sql,
        [
            employeeNumber,
            grossSalary,
            totalDeduction,
            netSalary,
            monthOfPayment
        ],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Salary Saved"
            });

        }
    );

});

// UPDATE

app.put("/api/salaries/:id",(req,res)=>{

    const id=req.params.id;

    const {
        employeeNumber,
        grossSalary,
        totalDeduction,
        monthOfPayment
    } = req.body;

    const netSalary =
        grossSalary - totalDeduction;

    const sql=`
    UPDATE Salary
    SET
    employeeNumber=?,
    grossSalary=?,
    totalDeduction=?,
    netSalary=?,
    monthOfPayment=?
    WHERE salaryId=?
    `;

    db.query(
        sql,
        [
            employeeNumber,
            grossSalary,
            totalDeduction,
            netSalary,
            monthOfPayment,
            id
        ],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Salary Updated"
            });

        }
    );

});

// DELETE

app.delete("/api/salaries/:id",(req,res)=>{

    const id=req.params.id;

    const sql=
    "DELETE FROM Salary WHERE salaryId=?";

    db.query(sql,[id],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"Salary Deleted"
        });

    });

});


// =============================
// REPORTS
// =============================

app.get("/api/reports",(req,res)=>{

    const report={};

    db.query(
        "SELECT COUNT(*) totalEmployees FROM Employee",
        (err,employees)=>{

            report.employees=
            employees[0].totalEmployees;

            db.query(
                "SELECT COUNT(*) totalDepartments FROM Department",
                (err,departments)=>{

                    report.departments=
                    departments[0].totalDepartments;

                    db.query(
                        "SELECT SUM(netSalary) totalPayroll FROM Salary",
                        (err,payroll)=>{

                            report.totalPayroll=
                            payroll[0].totalPayroll || 0;

                            db.query(
                                `SELECT COUNT(*) daily
                                FROM Salary
                                WHERE recordDate=CURDATE()`,
                                (err,daily)=>{

                                    report.daily=
                                    daily[0].daily;

                                    db.query(
                                        `SELECT COUNT(*) weekly
                                        FROM Salary
                                        WHERE YEARWEEK(recordDate)=YEARWEEK(NOW())`,
                                        (err,weekly)=>{

                                            report.weekly=
                                            weekly[0].weekly;

                                            db.query(
                                                `SELECT COUNT(*) monthly
                                                FROM Salary
                                                WHERE MONTH(recordDate)=MONTH(NOW())`,
                                                (err,monthly)=>{

                                                    report.monthly=
                                                    monthly[0].monthly;

                                                    res.json(report);

                                                }
                                            );

                                        }
                                    );

                                }
                            );

                        }
                    );

                }
            );

        }
    );

});


// =============================

app.listen(5000,()=>{
    console.log("Server Running on Port 5000");
});