import { Link, useNavigate } from 'react-router-dom';
import { Button, Form, Input, Row, Col, Divider, notification, message } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { loginAPI } from '../services/api.service';
import { useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../components/context/auth.context';


const LoginPage = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const {setUser} = useContext(AuthContext);

    const onFinish = async (values) => {
        setLoading(true);
        const res = await loginAPI(values.email, values.password);
        if (res.data) {
            message.success({
                content: 'Đăng nhập thành công!',
            }); 
            localStorage.setItem("access_token",res.data.access_token);
            setUser(res.data.user);
            navigate("/");
        } else {
            notification.error({
                message: 'Login failed',
                description: JSON.stringify(res.message),
            });
        }
        setLoading(false);
    };

    return (
        <Row justify="center" style={{ marginTop: "90px" }}>
            <Col xs={24} md={16} lg={8}>

                <fieldset style={{
                    padding: "20px",
                    margin: "5px",
                    border: "1px solid #eee", 
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)" 
                }}>
                    <legend style={{ fontSize: "18px", fontWeight: 500, padding: "0 5px" }}>
                        Đăng Nhập
                    </legend>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                    >

                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { required: true, message: 'Email không được để trống!' },
                                { type: "email", message: "Email không đúng định dạng!" }
                            ]}
                        >
                            <Input placeholder="Nhập email" />
                        </Form.Item>


                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[
                                { required: true, message: 'Password không được để trống!' },
                            ]}
                        >
                            <Input.Password onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    form.submit();
                                }

                            }}/>
                        </Form.Item>


                        <Form.Item style={{ marginBottom: "15px" }}>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}>
                                <Button
                                    loading={loading}
                                    onClick={() => form.submit()}
                                    type="primary"
                                    style={{ backgroundColor: "#4a6cf7", borderRadius: "6px" }} 
                                >
                                    Login
                                </Button>
                                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#4a6cf7' }}>
                                    Go to homepage <ArrowRightOutlined />
                                </Link>
                            </div>
                        </Form.Item>


                        <Divider style={{ margin: "15px 0" }} />


                        <div style={{ textAlign: "center", color: "#333" }}>
                            Chưa có tài khoản? <Link to="/register" style={{ color: "#4a6cf7" }}>Đăng ký tại đây</Link>
                        </div>
                    </Form>
                </fieldset>
            </Col>
        </Row>
    )
}

export default LoginPage;