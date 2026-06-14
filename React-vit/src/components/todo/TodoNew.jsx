import { useState } from "react";

const Todonew = (props) => {



    const [valueInput,  setValueInput] = useState("");

    const { addNewTodo } = props;


    const handleClick = () => {
        addNewTodo(valueInput);
        setValueInput(""); 
    }

    const handleOnChange = (name)   => {
        setValueInput(name);
    }
    return (
        <div className='todo-content'>
        <input type="text" placeholder='Nhap vao'
        onChange={(event) => handleOnChange(event.target.value)}
        value={valueInput}
        />
        <button
        onClick={handleClick}
        >Add</button>
        <div>MY text input = {valueInput} </div>
      </div>
    )
}

export default Todonew;