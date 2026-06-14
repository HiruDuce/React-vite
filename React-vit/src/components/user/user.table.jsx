import { Space, Table, Tag } from 'antd';
import { fetchAllUserAPI } from '../../services/api.service';
import { useEffect, useState } from 'react';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import UpDateUserModal from './update.user.modal';
import ViewUserDetail from './view.user.detail';
import { deleteUserAPI } from '../../services/api.service';
import { Popconfirm, notification } from 'antd';
const UserTable = (props) => {

    const { dataUser, loadUser, current, pageSize, total, setCurrent, setPageSize } = props;

    const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
    const [dataUpdate, setDataUpdate] = useState(null);

    const [dataDetail, setDataDetail] = useState(null);
    const [isDetalOpen, setIsDetalOpen] = useState(false);


    const columns = [
        {
            title: "STT",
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
            title: 'Full Name',
            dataIndex: 'fullName',

        },
        {
            title: 'Email',
            dataIndex: 'email',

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
                            title="Xóa người dùng"
                            description="Bạn có chắc chắn muốn xóa người dùng này?"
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

    const handleDeleteUser = async (id) => {
        const res = await deleteUserAPI(id);
        if (res.data) {
            notification.success({
                message: 'User deleted successfully',
                description: "xóa user thanh cong roi nhe",
            });
            await loadUser();
        } else {
            notification.error({
                message: 'User deleted failed',
                description: JSON.stringify(res.message),
            });
        }
    }

    const onChange = (pagination, filters, sorter, extra) => {
        ///nếu thay đổi trang
        if (pagination && pagination.current) {
            if (pagination.current !== current) {
                setCurrent(+pagination.current);
            }
        }

        ///nếu thay đổi tổng số phần tử trên một trang
        if (pagination && pagination.pageSize) {
            if (pagination.pageSize !== pageSize) {
                setPageSize(+pagination.pageSize);
                setCurrent(1);
            }
        }
    };



    return (
        <>
            <Table
                columns={columns}
                dataSource={props.dataUser}
                rowKey={"_id"}
                pagination={
                    {
                        current: current, pageSize: pageSize, showSizeChanger: true,
                        total: total, showTotal: (total, range) => { return (<div> {range[0]}-{range[1]} trên {total} rows</div>) }
                    }}
                onChange={onChange}

            />
            <UpDateUserModal
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadUser={loadUser}
            />
            <ViewUserDetail
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isDetalOpen={isDetalOpen}
                setIsDetalOpen={setIsDetalOpen}
                loadUser={loadUser}
            />
        </>
    );


}

export default UserTable;