import { useEffect, useState } from "react";
import { Input, notification, Modal } from 'antd';
import { creatUserAPI } from '../../services/api.service';
import { updateUserAPI } from '../../services/api.service';
const UpDateUserModal = (props) => {
    const [fullName, setfullName] = useState("");
    const [id, setId] = useState("");
    const [phone, setPhone] = useState("");

    const { isModalUpdateOpen, setIsModalUpdateOpen, dataUpdate, setDataUpdate, loadUser } = props;

    useEffect(() => {
        console.log("check data update: ", dataUpdate);
        if (dataUpdate) {
            setfullName(dataUpdate.fullName);
            setId(dataUpdate._id);
            setPhone(dataUpdate.phone);
        }
    }, [dataUpdate])

    const handleSubmitBtn = async () => {
        const res = await updateUserAPI(id, fullName, phone)
        if (res.data) {
            notification.success({
                message: 'User updated successfully',
                description: "cap nhat user thanh cong roi nhe",
            });
            resetAndCloseModal();
            await loadUser();
        } else {
            notification.error({
                message: 'User updated failed',
                description: JSON.stringify(res.message),
            });
        }

    }

    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false);
        setfullName("");
        setId("");
        setPhone("");
        setDataUpdate(null);
    }

    return (
        <Modal title="Update a User"
            open={isModalUpdateOpen}
            onOk={() => handleSubmitBtn()}
            onCancel={() => resetAndCloseModal()}
            maskClosable={false}
            okText={"Save"}>


            <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                <div>
                    <span>Id</span>
                    <Input
                        value={id}
                        disabled
                    />
                </div>
                <div>
                    <span>Full name</span>
                    <Input
                        value={fullName}
                        onChange={(event) => { setfullName(event.target.value) }}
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
    )
}

export default UpDateUserModal;
