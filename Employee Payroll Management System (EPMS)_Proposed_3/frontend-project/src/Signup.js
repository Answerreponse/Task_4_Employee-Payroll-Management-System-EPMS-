import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import axios from "axios";

function Signup(){
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");
    const [message,setMessage]=useState("");
    const [error,setError]=useState("");

    const navigate=useNavigate();

    const handleSignup=async(e)=>{
        e.preventDefault();
        try{
            await axios.post("http://localhost:5000/api/signup", {username,password});
            setMessage("Account Created Successfully. Redirecting to Login...");
            setTimeout(()=>navigate("/"),2000);
        }catch(err){
            setError(err.response?.data?.message || "Signup failed");
        }
    };

    return(
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-blue-700 text-xl font-bold underline mb-4 text-center">
                    Signup
                </h2>
                {message && <p className="text-green-500 mb-2">{message}</p>}
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <form onSubmit={handleSignup} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e)=>setUsername(e.target.value)}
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
                        Signup
                    </button>
                </form>
                <p className="mt-4 text-center">
                    Already have an account? 
                    <Link to="/" className="text-blue-500 underline ml-1">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;