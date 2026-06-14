import { useNavigate } from "react-router";
import { Button, Input, Form, notification, Row, Col, Divider } from "antd";
import { registerUserAPI } from "../services/api.service";
import { Link,  } from "react-router-dom";
const RegisterPage = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();


    const onFinish = async (values) => {
        const res = await registerUserAPI(
            values.fullName,
            values.email,
            values.password,
            values.phone);
        console.log("check res", res);

        if (res.data) {
            notification.success({
                message: 'Register successfully',
                description: "dang ky thanh cong roi nhe",
            });
            navigate("/login");
        } else {
            notification.error({
                message: 'Register failed',
                description: JSON.stringify(res.message),
            });
        }
    }



    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            style={{ margin: "30px" }}
        // onFinishFailed={onFinishFailed}
        >
            <h3 style={{textAlign:"center"}}>Đăng ký tài khoản</h3>
            <Row justify="center">
                <Col xs={24} md={6}>
                    <Form.Item
                        label="Full Name"
                        name="fullName"
                        rules={[{ required: true, message: 'Please input your full name!' }]}
                    >
                        <Input />
                    </Form.Item>
                </Col>
            </Row>
            <Row justify="center">
                <Col xs={24} md={6}>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: 'Please input your email!' }]}
                    >
                        <Input />
                    </Form.Item>
                </Col>
            </Row>

            <Row justify="center">
                <Col xs={24} md={6}>
                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password />
                    </Form.Item>
                </Col>
            </Row>

            <Row justify="center">
                <Col xs={24} md={6}>
                    <Form.Item
                        label="Phone number"
                        name="phone"
                        rules={[{
                            required: true,
                            pattern: new RegExp(/\d+/g),
                            message: "Wrong format!"
                        }
                        ]}
                    >
                        <Input />
                    </Form.Item>
                </Col>
            </Row>

            <Row justify="center">
                <Col xs={24} md={6}>
                    <div>
                        <Button
                            onClick={() => form.submit()}
                            type="primary">
                            Register
                        </Button>
                    </div>
                    <Divider />
                    <div>
                        Đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link>
                    </div>
                </Col>
            </Row>

        </Form >
    )
}

export default RegisterPage;