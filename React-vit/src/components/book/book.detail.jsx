
import { Drawer } from 'antd';
const BookDetail = (props) => {
    const { dataDetail, setDataDetail, isDetalOpen, setIsDetalOpen } = props;
    return (
        <Drawer
            width={"40vw"}
            title="Chi tiết sách"
            placement="right"
            onClose={() => {
                setDataDetail(null);
                setIsDetalOpen(false);
            }}
            open={isDetalOpen}
        >
            {dataDetail ? <>
                <div>
                    <p><strong>ID:</strong> {dataDetail._id}</p>
                    <p><strong>Tiêu đề:</strong> {dataDetail.mainText}</p>
                    <p><strong>Giá tiền:</strong> {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(dataDetail.price)}</p>
                    <p><strong>Đã bán:</strong> {dataDetail.sold}</p>
                    <p><strong>Số lượng:</strong> {dataDetail.quantity}</p>
                    <p><strong>Tác giả:</strong> {dataDetail.author}</p>
                    <p>Thumbnail</p>
                    <div style={{ height: "200px", width: "200px", border: "1px solid #ccc", marginTop: "10px" }}>
                        <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                        src={`${import.meta.env.VITE_BACKEND_URL}/images/book/${dataDetail.thumbnail}`} alt="Thumbnail" />
                    </div>
                    
                </div>
            </>
                :
                <>
                    <p>Không có dữ liệu</p>
                </>

            }
        </Drawer>
    )
}

export default BookDetail;