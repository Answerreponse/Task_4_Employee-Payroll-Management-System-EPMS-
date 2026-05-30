import {useState, useEffect} from "react";
import axios from "axios";

function Employee(){

    const [employeeNumber,setEmployeeNumber]=useState("");
    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [address,setAddress]=useState("");
    const [position,setPosition]=useState("");
    const [telephone,setTelephone]=useState("");
    const [gender,setGender]=useState("Male");
    const [hiredDate,setHiredDate]=useState("");
    const [departmentCode,setDepartmentCode]=useState("");
    const [departments,setDepartments]=useState([]);
    const [message,setMessage]=useState("");

    useEffect(()=>{
        // Fetch department list
        axios.get("http://localhost:5000/api/departments")
            .then(res=>setDepartments(res.data))
            .catch(err=>console.log(err));
    },[]);

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await axios.post("http://localhost:5000/api/employees",{
                employeeNumber,
                firstName,
                lastName,
                address,
                position,
                telephone,
                gender,
                hiredDate,
                departmentCode
            });
            setMessage("Employee saved successfully!");
            setEmployeeNumber(""); setFirstName(""); setLastName("");
            setAddress(""); setPosition(""); setTelephone("");
            setGender("Male"); setHiredDate(""); setDepartmentCode("");
        }catch(err){
            setMessage(err.response?.data?.message || "Error saving employee");
        }
    };

    return(
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-blue-700 text-xl font-bold underline mb-4">Add Employee</h2>
                {message && <p className="text-green-500 mb-2">{message}</p>}
                <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Employee Number"
                        value={employeeNumber}
                        onChange={(e)=>setEmployeeNumber(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e)=>setFirstName(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e)=>setLastName(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Address"
                        value={address}
                        onChange={(e)=>setAddress(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Position"
                        value={position}
                        onChange={(e)=>setPosition(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Telephone"
                        value={telephone}
                        onChange={(e)=>setTelephone(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <select
                        value={gender}
                        onChange={(e)=>setGender(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                    <input
                        type="date"
                        value={hiredDate}
                        onChange={(e)=>setHiredDate(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <select
                        value={departmentCode}
                        onChange={(e)=>setDepartmentCode(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    >
                        <option value="">Select Department</option>
                        {departments.map(dep=>(
                            <option key={dep.departmentCode} value={dep.departmentCode}>
                                {dep.departmentName}
                            </option>
                        ))}
                    </select>
                    <div className="md:col-span-4">
                        <button
                            type="submit"
                            className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500"
                        >
                            Save Employee
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Employee;