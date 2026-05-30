import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import axios from "axios";

function Login({setToken,setUsername}){

    const [username,setLocalUsername]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");

    const navigate=useNavigate();

    const handleLogin=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post(
                "http://localhost:5000/api/login",
                {username,password}
            );
            localStorage.setItem("token",res.data.token);
            localStorage.setItem("username",res.data.username);
            setToken(res.data.token);
            setUsername(res.data.username);
            navigate("/home");
        }catch(err){
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return(
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-blue-700 text-xl font-bold underline mb-4 text-center">
                    Login
                </h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <form onSubmit={handleLogin} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e)=>setLocalUsername(e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full bg-blue-400 text-white py-2 rounded hover:bg-blue-500"
                    >
                        Login
                    </button>
                </form>
                <p className="mt-4 text-center">
                    Don't have an account? 
                    <Link to="/signup" className="text-blue-500 underline ml-1">
                        Signup
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;