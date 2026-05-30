import { useEffect, useState } from "react";
import axios from "axios";

function Report() {

    const [reports, setReports] = useState({
        employees: 0,
        departments: 0,
        totalPayroll: 0,
        daily: 0,
        weekly: 0,
        monthly: 0
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {

            const res = await axios.get(
                "http://localhost:5000/api/reports"
            );

            console.log(res.data);

            setReports(res.data);

        } catch (err) {

            console.log(err);

            setMessage("Error fetching reports");

        }
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            <div className="bg-white p-6 rounded shadow">

                <h2 className="text-blue-700 text-xl font-bold underline mb-4">
                    Payroll Reports
                </h2>

                {message && (
                    <p className="text-red-500 mb-4">
                        {message}
                    </p>
                )}

                <div className="grid md:grid-cols-3 gap-4 mb-6">

                    <div className="bg-blue-100 p-4 rounded shadow">
                        <h3 className="font-bold text-lg">
                            Total Employees
                        </h3>

                        <p className="text-2xl">
                            {reports.employees}
                        </p>
                    </div>

                    <div className="bg-green-100 p-4 rounded shadow">
                        <h3 className="font-bold text-lg">
                            Total Departments
                        </h3>

                        <p className="text-2xl">
                            {reports.departments}
                        </p>
                    </div>

                    <div className="bg-yellow-100 p-4 rounded shadow">
                        <h3 className="font-bold text-lg">
                            Total Payroll
                        </h3>

                        <p className="text-2xl">
                            {reports.totalPayroll}
                        </p>
                    </div>

                </div>

                <table className="w-full border">

                    <thead className="bg-gray-600 text-white">

                        <tr>
                            <th className="border p-2">
                                Report Type
                            </th>

                            <th className="border p-2">
                                Value
                            </th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td className="border p-2">
                                Daily Payroll Records
                            </td>

                            <td className="border p-2">
                                {reports.daily}
                            </td>
                        </tr>

                        <tr>
                            <td className="border p-2">
                                Weekly Payroll Records
                            </td>

                            <td className="border p-2">
                                {reports.weekly}
                            </td>
                        </tr>

                        <tr>
                            <td className="border p-2">
                                Monthly Payroll Records
                            </td>

                            <td className="border p-2">
                                {reports.monthly}
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Report;