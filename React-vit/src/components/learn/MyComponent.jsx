import './style.css';

const MyComponent = () => {
    // const hoidanit = "eric";
    // const hoidanit = 25;
    // const hoidanit = false;
    // const hoidanit = undefined;
    // const hoidanit = {
    //     name: "hoi dan it",
    //     age: 25
    // };
    const hoidanit = [1, 2, 3]

    return (
        <>
            <div> {JSON.stringify(hoidanit)} Phung Duc hieu dep zai</div>
            <div>{console.log("ERIC")}</div>
            <div className='child'
                style={
                    { boderRadius: "10px" }
                }
            > child</div>
        </>

    );
}

export default MyComponent;