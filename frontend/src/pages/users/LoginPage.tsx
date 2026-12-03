import { useNavigate } from "react-router-dom";
import LoginForm_v2 from "../../components/users/LoginForm_v2";

function LoginPage() {
    const navigate = useNavigate();
    return <LoginForm_v2 onSuccess={() => navigate("/missions-list")} />;
}

export default LoginPage;
