import { Navigate } from "react-router-dom";

function ProtectedRoutes ({children}) {

    const token = sessionStorage.getItem("access");

    if(!token){
        return <Navigate to="/Login" replace/>;
    }

    return children;

}

export default ProtectedRoutes