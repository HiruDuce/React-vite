import { useEffect, useState } from 'react';
import { Table, Button, Popconfirm  } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchAllBookAPI } from '../../services/api.service';
import BookDetail from './book.detail';
import CreatBookControl from './creat.book.control';
import CreatBookUncontrol from './creat.book.uncontrol';
const BookTable = () => {

    const [dataBook, setDataBook] = useState([]);
    const [current, setCurrent] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    const [total, setTotal] = useState(0);

    const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
    const [dataUpdate, setDataUpdate] = useState(null);

    const [dataDetail, setDataDetail] = useState(null);
    const [isDetalOpen, setIsDetalOpen] = useState(false);

    const [isCreateOpen, setIsCreateOpen] = useState(false);

    useEffect(() => {
        loadBook();
    }, [current, pageSize]);

    const loadBook = async () => {
        const res = await fetchAllBookAPI(current, pageSize);
        console.log("check res book", res);
        if (res.data) {
            setDataBook(res.data.result);
            setTotal(res.data.meta.total);
            setCurrent(res.data.meta.current);
        }
    }


    const handleDeleteUser = (_id) => {

    }

    const columns = [
        {
            title: 'STT',
            render: (_, record, index) => {
                return (
                    <>
                        {(index + 1) + (current - 1) * pageSize}
                    </>
                )
            }
        },
        {
            title: 'ID',
            dataIndex: '_id',
            render: (_, record) => {
                return (
                    <a
                        href='#'
                        onClick={() => {
                            setDataDetail(record);
                            setIsDetalOpen(true);
                        }}

                    >{record._id}</a>
                )
            }
        },
        {
            title: 'Tiêu đề ',
            dataIndex: 'mainText',

        },
        {
            title: 'Giá tiền ',
            dataIndex: 'price',
            render: (text, record, index, action) => {
                if (text)
                    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(text);

            }
        },

        {
            title: 'Số lượng',
            dataIndex: 'quantity',

        },
        {
            title: 'Tác giả',
            dataIndex: 'author',

        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <>
                    <div style={{ display: "flex", gap: "20px" }}>
                        <EditOutlined
                            onClick={() => {
                                setDataUpdate(record);
                                setIsModalUpdateOpen(true);
                            }}
                            style={{ cursor: "pointer", color: "blue" }} />

                        <Popconfirm
                            title="Xóa Book"
                            description="Bạn có chắc chắn muốn xóa book này?"
                            onConfirm={() => {
                                handleDeleteUser(record._id)
                            }}
                            oktext="Yes"
                            cancelText="No"
                            placement="left"
                        >
                            <DeleteOutlined style={{ cursor: "pointer", color: "red" }} />
                        </Popconfirm>


                    </div>
                </>


            ),
        },
    ];


    return (
        <>
            <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3>Table User</h3>
                    <Button
                        onClick={() => setIsCreateOpen(true)}
                        type="primary">Creat User</Button>
                </div>
            </div>
            <div>
                <Table
                    columns={columns}
                    dataSource={dataBook}
                    pagination={{
                        current: current,
                        pageSize: pageSize,
                        showSizeChanger: true,
                        total: total,
                        onChange: (page, pageSize) => {
                            setCurrent(page);
                            setPageSize(pageSize);
                        }
                    }}
                />

                <BookDetail
                    dataDetail={dataDetail}
                    setDataDetail={setDataDetail}
                    isDetalOpen={isDetalOpen}
                    setIsDetalOpen={setIsDetalOpen}
                />

                {/* <CreatBookControl
                    isCreateOpen={isCreateOpen}
                    setIsCreateOpen={setIsCreateOpen}
                    loadBook={loadBook}
                /> */}

                <CreatBookUncontrol
                    isCreateOpen={isCreateOpen}
                    setIsCreateOpen={setIsCreateOpen}
                    loadBook={loadBook}
                />

            </div>

        </>

    )
}

export default BookTable;