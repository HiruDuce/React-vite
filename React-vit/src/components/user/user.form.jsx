import { Button, Input, notification, Modal } from 'antd';
import { useState } from 'react';
import axios from 'axios';
import { creatUserAPI } from '../../services/api.service';
import { json } from 'react-router-dom';
const UserForm = (props) => {
    const  { loadUser } = props;

    const [fullName, setfullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmitBtn = async () => {
        const res = await creatUserAPI(fullName, email, password, phone)
        if (res.data) {
            notification.success({
                message: 'User created successfully',
                description: "tao user thanh cong roi nhe",
            });
            resetAndCloseModal();
            await loadUser();
        } else {
            notification.error({
                message: 'User created failed',
                description: JSON.stringify(res.message),
            });
        }

    }

    const resetAndCloseModal = () => {
        setIsModalOpen(false);
        setfullName("");
        setEmail("");
        setPassword("");
        setPhone("");
    }


    return (
        <div className="user-form" style={{ margin: "10px 0" }}>
            <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3>Table User</h3>
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        type="primary">Creat User</Button>
                </div>
            </div>

            <Modal title="Creat User"
                open={isModalOpen}
                onOk={() => handleSubmitBtn()}
                onCancel={() => resetAndCloseModal()}
                maskClosable={false}
                okText={"CREAT"}>


                <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                    <div>
                        <span>Full name</span>
                        <Input
                            value={fullName}
                            onChange={(event) => { setfullName(event.target.value) }}
                        />
                    </div>
                    <div>
                        <span>Email</span>
                        <Input
                            value={email}
                            onChange={(event) => { setEmail(event.target.value) }}
                        />
                    </div>
                    <div>
                        <span>Password</span>
                        <Input.Password
                            value={password}
                            onChange={(event) => { setPassword(event.target.value) }}
                        />
                    </div>
                    <div>
                        <span>Phone number</span>
                        <Input
                            value={phone}
                            onChange={(event) => { setPhone(event.target.value) }}
                        />
                    </div>
                </div>

            </Modal>

        </div>
    )
}

export default UserForm;