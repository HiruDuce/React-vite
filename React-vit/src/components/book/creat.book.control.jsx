import { useState } from "react";
import { creatBookAPI } from "../../services/api.service";
import { notification } from "antd";
import { Input, Modal, InputNumber, Select, Button } from "antd";
import { handleUploadFileAPI } from "../../services/api.service";
const CreatBookControl = (props) => {

    const { isCreateOpen, setIsCreateOpen, loadBook } = props;

    const [mainText, setMainText] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState(0);
    const [quantity, setQuantity] = useState(0);
    const [category, setCategory] = useState("");

    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleSubmitBtn = async (event) => {
        if (!selectedFile) {
            notification.error({
                message: "Error creat book",
                description: "Vui lòng upload ảnh"
            })
            return;
        }

        ///step 1 : upload file

        const resUpload = await handleUploadFileAPI(selectedFile, "book");
        if (resUpload.data) {
            const newThumbnail = resUpload.data.fileUploaded;
            const resBook = await creatBookAPI(newThumbnail, mainText, author, price, quantity, category);

            if (resBook.data) {
                resetAndCloseModal();
                await loadBook();
                notification.success({
                    message: "Creat book",
                    description: "Tạo mới book thành công"
                })
            } else {
                notification.error({
                    message: 'User created failed',
                    description: JSON.stringify(resBook.message),
                });
            }
        } else {
            notification.error({
                message: "Error upload file",
                description: JSON.stringify(resUpload.message)
            })
        }
    }

        const resetAndCloseModal = () => {
            setMainText("");
            setAuthor("");
            setPrice(0);
            setQuantity(0);
            setCategory("");
            setSelectedFile(null);
            setPreview(null);
            setIsCreateOpen(false);
        }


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


        return (
            <>


                <div className="book-form" style={{ margin: "10px 0" }}>

                    <Modal title="Creat User"
                        style={{ top: "38px" }}
                        open={isCreateOpen}
                        onOk={() => handleSubmitBtn()}
                        onCancel={() => resetAndCloseModal()}
                        maskClosable={false}
                        okText={"CREAT"}>


                        <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                            <div>
                                <span>Tiêu đề</span>
                                <Input
                                    value={mainText}
                                    onChange={(event) => { setMainText(event.target.value) }}
                                />
                            </div>
                            <div>
                                <span>Tác giả</span>
                                <Input
                                    value={author}
                                    onChange={(event) => { setAuthor(event.target.value) }}
                                />
                            </div>
                            <div>
                                <span>Giá tiền</span>
                                <InputNumber
                                    style={{ width: "100%" }}
                                    addonAfter={"đ"}
                                    value={price}
                                    onChange={(value) => { setPrice(value) }}
                                />
                            </div>
                            <div>
                                <span>Số lượng</span>
                                <InputNumber
                                    style={{ width: "100%" }}
                                    value={quantity}
                                    onChange={(value) => { setQuantity(value) }}
                                />
                            </div>
                            <div>
                                <div>Thể loại</div>
                                <Select
                                    style={{ width: "100%" }}
                                    value={category}
                                    onChange={(value) => { setCategory(value) }}
                                    options={[
                                        { value: 'Arts', label: 'Arts' },
                                        { value: 'Business', label: 'Business' },
                                        { value: 'Comics', label: 'Comics' },

                                        { value: 'Cooking', label: 'Cooking' },
                                        { value: 'Entertainment', label: 'Entertainment' },
                                        { value: 'History', label: 'History' },

                                        { value: 'Music', label: 'Music' },
                                        { value: 'Sports', label: 'Sports' },
                                        { value: 'Teen', label: 'Teen' },
                                        { value: 'Travel', label: 'Travel' },
                                    ]}
                                />
                            </div>
                            <div>
                                <div>Ảnh thumbnail</div> 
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
                                    >Upload </label>
                                    <input
                                        type="file" hidden id="btnUpload"
                                        onChange={(event) => handleOnChangeFile(event)}
                                        onClick={(event) => event.target.value = null}
                                    />
                                </div>
                                {preview &&
                                    <>
                                        <div style={{ height: "200px", width: "200px", border: "1px solid #ccc", marginTop: "10px" }}>
                                            <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                                                src={preview} />
                                        </div>
                                    </>
                                }
                            </div>
                        </div>

                    </Modal>
                </div>
            </>


        )
    
}

export default CreatBookControl;