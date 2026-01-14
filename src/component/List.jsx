
import { removeData,updateData} from '../api/todo';
import { useState } from 'react';
import { toast } from 'react-toastify';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';
const List = ({item,handleGetData}) => {
    const [isEdit,setIsEdit] = useState(false);
    const [title,setTitle] = useState(item.title);//คนละอันกับอีกหน้า


    //ดึงค่าเก่ามาแสดง
    const handleEdit = (id)=>{
      setIsEdit(!isEdit);
       console.log(id)
    }
    console.log(isEdit);

    //สำหรับเปลี่ยนแปลงค่าที่ดึงมา
    const handleOnChange=(e)=>{
      setTitle(e.target.value)
    }



    const handleConfirm=(id)=>{
      setIsEdit(!isEdit)
      console.log(title)
      updateData(id,{title})
      .then((res)=>{
        console.log(res)
        toast.success(`Updated ${res.data.updated.title} Success!!`)
        handleGetData();
      })
      .catch((err)=>{
        console.log(err)
      })
    }

    //การจัดการการลบ
    const handleDelete = async(id)=>{
        removeData(id)
        .then((res)=>{
            console.log(res.data)
            toast.success(`Deleted ${res.data.deleted.title} Success`)
            handleGetData(); //รีเฟรช
        })
        .catch((err)=>{
            console.log(err)
        })
    }
  return (
        <ListGroup as="ol">
        <ListGroup.Item 
        as="li"
        className="d-flex justify-content-between align-items-start"
      >
        <div className="ms-2 me-auto">
        {
          isEdit?<input type="text" 
          onChange={handleOnChange}
          value={title}/>: <div className="fw-normal">{item.title}</div>
        }  
        </div>
        {
          isEdit
          ?<Button variant="primary" className="me-2" onClick={()=>handleConfirm(item.id)}>Confirm</Button>
          :<Button variant="warning" className="me-2" onClick={()=>handleEdit(item.id)}>Edit</Button>
        }
          <Button variant="danger" onClick={()=>handleDelete(item.id)}>Delete</Button>
          
          </ListGroup.Item>
          </ListGroup>

  )
}

export default List