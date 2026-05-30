import {useState} from "react";
import axios from "axios";

function Department(){
    const [departmentCode,setDepartmentCode]=useState("");
    const [departmentName,setDepartmentName]=useState("");
    const [message,setMessage]=useState("");

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await axios.post("http://localhost:5000/api/departments",{
                departmentCode,
                departmentName
            });
            setMessage("Department saved successfully!");
            setDepartmentCode("");
            setDepartmentName("");
        }catch(err){
            setMessage(err.response?.data?.message || "Error saving department");
        }
    };

    return(
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-blue-700 text-xl font-bold underline mb-4">Add Department</h2>
                {message && <p className="text-green-500 mb-2">{message}</p>}
                <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Department Code"
                        value={departmentCode}
                        onChange={(e)=>setDepartmentCode(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Department Name"
                        value={departmentName}
                        onChange={(e)=>setDepartmentName(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <div className="md:col-span-4">
                        <button
                            type="submit"
                            className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500"
                        >
                            Save Department
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Department;