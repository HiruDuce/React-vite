import { Button, Drawer, notification } from 'antd';
import { useState } from 'react';
import { handleUploadFileAPI } from '../../services/api.service';
import { updateUserAvatarAPI } from '../../services/api.service';
const ViewUserDetail = (props) => {
    const { dataDetail, setDataDetail, isDetalOpen, setIsDetalOpen,loadUser } = props;

    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleOnChangeFile = (event) => {
        if (!event.target.files || event.target.files.length === 0) {
            setSelectedFile(null);
            setPreview(null);
            return;
        }

        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            const objectUrl = URL.createObjectURL(file);
            setPreview(objectUrl);
        }

    }

    const handleUpdateUserAvatar = async () => {
        const resUpload = await handleUploadFileAPI(selectedFile, "avatar");
        if (resUpload.data) {
            const newAvatar = resUpload.data.fileUploaded;
            const resUpdateAvatar = await updateUserAvatarAPI(
                newAvatar, dataDetail._id, dataDetail.fullName, dataDetail.phone);

            if (resUpdateAvatar.data) {
                setIsDetalOpen(false);
                setSelectedFile(null);
                setPreview(null);
                await loadUser();

                notification.success({
                    message: 'Update avatar successfully',
                    description: "cap nhat avatar thanh cong roi nhe",
                });
            } else {
                notification.error({
                    message: 'Update avatar failed',
                    description: JSON.stringify(resUpdateAvatar.message),
                });
            }
        } else {
            notification.error({
                message: 'Upload file failed',
                description: JSON.stringify(resUpload.message),
            });
        }
        console.log("check res upload file: ", resUpload);
    };

    return (
        <Drawer
            width={"40vw"}
            title="Chi tiết User"
            onClose={() => {
                setIsDetalOpen(false);
                setDataDetail(null);
            }}
            open={isDetalOpen}
        >
            {dataDetail ? (
                <>
                    <p><b>ID: </b>{dataDetail._id}</p>
                    <p><b>Full Name: </b>{dataDetail.fullName}</p>
                    <p><b>Email: </b>{dataDetail.email}</p>
                    <p><b>Phone: </b>{dataDetail.phone}</p>
                    <br />
                    <p>Avatar:</p>
                    <div style={{ height: "200px", width: "200px", border: "1px solid #ccc", marginTop: "10px" }}>
                        <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                            src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${dataDetail.avatar}`} alt="Avatar" />
                    </div>
                    <div>
                        <label htmlFor="btnUpload"
                            style={{
                                userSelect: "none",
                                display: "block",
                                marginTop: "20px",
                                padding: "10px 15px",
                                backgroundColor: "blue",
                                color: "white",
                                width: "fit-content",
                                cursor: "pointer",
                                borderRadius: "5px"
                            }}
                        >Upload Avatar</label>
                        <input
                            onChange={(event) => handleOnChangeFile(event)}
                            id="btnUpload" type="file" hidden />
                    </div>
                    {preview &&
                        <>
                            <div style={{ height: "200px", width: "200px", border: "1px solid #ccc", marginTop: "10px" }}>
                                <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                                    src={preview} alt="Avatar" />
                            </div>
                            <Button
                                onClick={() => handleUpdateUserAvatar()}
                                style={{ marginTop: "10px" }} type='primary'>Save</Button>
                        </>
                    }

                </>
            ) : (
                <p>Không có dữ liệu</p>
            )}

        </Drawer>
    )
}

export default ViewUserDetail;