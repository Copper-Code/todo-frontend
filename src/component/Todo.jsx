import {useState,useEffect} from "react";

import Card from 'react-bootstrap/Card';
import { toast } from "react-toastify";
import List from "./List";
import { getData,createData } from "../api/todo";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

const Todo = () => {
    const [data,setData] = useState([]); //สำหรับดึงข้อมูลจากหลังบ้าน
    const [title,setTitle] = useState('');
    // const [status,setStatus] = useState('');
    useEffect(()=>{
        handleGetData()
    },[])
    
    const handleGetData = async()=>{
      getData()
      .then((res)=>{
        console.log(res.data.todos);
        setData(res.data.todos);
      }).catch((err)=>{
        console.log(err)
      })
    };

    const handleOnChange = (e)=>{
      setTitle(e.target.value)
    }
    //   const OnChangeStatus = (e)=>{
    //   setStatus(e.target.value)
    // }

    const handleAddData =()=>{
      createData({title,status})
      .then((res)=>{
        console.log(res)
        toast.success(`Add Todo ${res.data.newTodo.title}  Success`);
        handleGetData()
      })
      .catch((err)=>{
        console.log(err)
      })
    }
  return (
  <div className="container py-4">
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-6">
<Card> 
 {/* className="p-2 bg-light border" */}
  <Card.Body className="m-3">
    <Card.Title className="mb-5 fs-3 fw-bolder text-start">To-Do List</Card.Title>

     <InputGroup className="mb-3">
     <Form.Control
          placeholder="Input your To Do List"
          aria-label="Input your To Do List"
          aria-describedby="basic-addon2"
           onChange={handleOnChange}
        />
          {/* <input type="text" name="title" onChange={handleOnChange}/> */}
         
            <Button variant="primary"  onClick={handleAddData}>Add Data</Button>
    </InputGroup>

    <div className="d-grid gap-3">
      {data.map((item,index)=>(
        <List key={index} item={item} handleGetData={handleGetData}/>
      ))}
    </div>

    </Card.Body>
    </Card> 
      </div>
    </div>
  </div>

  )
};
export default Todo