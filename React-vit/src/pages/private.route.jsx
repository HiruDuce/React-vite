import { useContext } from 'react';
import { AuthContext } from '../components/context/auth.context';
import { Navigate } from 'react-router-dom';
import { Result, Button } from 'antd';
import { Link } from 'react-router-dom';

const PrivateRoute = (props) => {

    const { user } = useContext(AuthContext);


    if (user && user.id) {
        return (
            <>
                {props.children}
            </>
        )
    }
    // return (<Navigate to="/login" replace />) ;

    return (

        <Result
            status="403"
            title="Unauthorized!"
            subTitle={"Bạn cần đăng nhập để truy cập nguồn tài nguyên này."}
            extra={<Button type="primary">
                <Link to="/">
                    Back to homepage
                </Link>
            </Button>}
        />
    )
}

export default PrivateRoute;