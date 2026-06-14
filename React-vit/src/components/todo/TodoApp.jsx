import './todo.css'
import Todonew from './TodoNew'
import TodoData from './TodoData'
import reactLogo from '../../assets/react.svg'
import { useState } from 'react'
import { use } from 'react'

const TodoApp = () => {
    const [todoList, setTodoList] = useState([
        // { id: 1, name: "Learning React" },
        // { id: 2, name: "Watching Youtube" },
    ]);


    const addNewTodo = (name) => {
        const newTodo = {
            id: randomIntFromInterval(3, 1000000),
            name: name
        }
        setTodoList([...todoList, newTodo]);
    }

    const deleteTodo = (id) => {
        const newTodo = todoList.filter(item => item.id !== id);
        setTodoList(newTodo);
    }

    const randomIntFromInterval = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    return (
        <div className="todo-container">
            <div className="todo-title">Todo list</div>
            <Todonew
                addNewTodo={addNewTodo}
            />
            {todoList.length > 0 ?
                <TodoData
                    todoList={todoList}
                    deleteTodo={deleteTodo}
                />
                :
                <div className='todo-image'>
                    <img src={reactLogo} alt="" />
                </div>
            }
        </div>
    )
}

export default TodoApp;