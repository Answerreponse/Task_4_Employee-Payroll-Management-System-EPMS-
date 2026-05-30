import {useState, useEffect} from "react";
import axios from "axios";

function Salary(){

    const [employeeNumber,setEmployeeNumber]=useState("");
    const [grossSalary,setGrossSalary]=useState("");
    const [totalDeduction,setTotalDeduction]=useState("");
    const [monthOfPayment,setMonthOfPayment]=useState("");
    const [employees,setEmployees]=useState([]);
    const [salaries,setSalaries]=useState([]);
    const [editId,setEditId]=useState(null);
    const [message,setMessage]=useState("");

    useEffect(()=>{
        fetchEmployees();
        fetchSalaries();
    },[]);

    const fetchEmployees=async()=>{
        const res=await axios.get("http://localhost:5000/api/employees");
        setEmployees(res.data);
    };

    const fetchSalaries=async()=>{
        const res=await axios.get("http://localhost:5000/api/salaries");
        setSalaries(res.data);
    };

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            if(editId){
                await axios.put(`http://localhost:5000/api/salaries/${editId}`,{
                    employeeNumber,
                    grossSalary,
                    totalDeduction,
                    monthOfPayment
                });
                setMessage("Salary updated successfully!");
                setEditId(null);
            }else{
                await axios.post("http://localhost:5000/api/salaries",{
                    employeeNumber,
                    grossSalary,
                    totalDeduction,
                    monthOfPayment
                });
                setMessage("Salary saved successfully!");
            }
            setEmployeeNumber(""); setGrossSalary(""); setTotalDeduction(""); setMonthOfPayment("");
            fetchSalaries();
        }catch(err){
            setMessage(err.response?.data?.message || "Error saving salary");
        }
    };

    const handleEdit=(salary)=>{
        setEditId(salary.salaryId);
        setEmployeeNumber(salary.employeeNumber);
        setGrossSalary(salary.grossSalary);
        setTotalDeduction(salary.totalDeduction);
        setMonthOfPayment(salary.monthOfPayment);
    };

    const handleDelete=async(id)=>{
        await axios.delete(`http://localhost:5000/api/salaries/${id}`);
        setMessage("Salary deleted successfully!");
        fetchSalaries();
    };

    return(
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="text-blue-700 text-xl font-bold underline mb-4">
                    {editId ? "Edit Salary" : "Add Salary"}
                </h2>
                {message && <p className="text-green-500 mb-2">{message}</p>}
                <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
                    <select
                        value={employeeNumber}
                        onChange={(e)=>setEmployeeNumber(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    >
                        <option value="">Select Employee</option>
                        {employees.map(emp=>(
                            <option key={emp.employeeNumber} value={emp.employeeNumber}>
                                {emp.firstName} {emp.lastName}
                            </option>
                        ))}
                    </select>
                    <input
                        type="number"
                        placeholder="Gross Salary"
                        value={grossSalary}
                        onChange={(e)=>setGrossSalary(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="number"
                        placeholder="Total Deduction"
                        value={totalDeduction}
                        onChange={(e)=>setTotalDeduction(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Month of Payment"
                        value={monthOfPayment}
                        onChange={(e)=>setMonthOfPayment(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <div className="md:col-span-4">
                        <button
                            type="submit"
                            className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500"
                        >
                            {editId ? "Update Salary" : "Save Salary"}
                        </button>
                    </div>
                </form>
            </div>
            <div className="bg-white p-6 rounded shadow">
                <h3 className="text-blue-700 font-bold mb-4">Salary Records</h3>
                <table className="w-full border">
                    <thead className="bg-gray-600 text-white">
                        <tr>
                            <th className="p-2">Employee</th>
                            <th className="p-2">Gross Salary</th>
                            <th className="p-2">Deduction</th>
                            <th className="p-2">Net Salary</th>
                            <th className="p-2">Month</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {salaries.map(sal=>(
                            <tr key={sal.salaryId} className="text-center border-t">
                                <td className="p-2">{sal.employeeName}</td>
                                <td className="p-2">{sal.grossSalary}</td>
                                <td className="p-2">{sal.totalDeduction}</td>
                                <td className="p-2">{sal.netSalary}</td>
                                <td className="p-2">{sal.monthOfPayment}</td>
                                <td className="p-2 space-x-2">
                                    <button
                                        className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500"
                                        onClick={()=>handleEdit(sal)}
                                    >Edit</button>
                                    <button
                                        className="bg-red-500 px-2 py-1 rounded hover:bg-red-600"
                                        onClick={()=>handleDelete(sal.salaryId)}
                                    >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Salary;