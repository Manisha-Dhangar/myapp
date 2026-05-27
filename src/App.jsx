 import React from "react";
import "./App.css";

class App extends React.Component{
  constructor(props){
    super(props);
    this.input=React.createRef();
    this.state={
      task:["task1","task2"],
      isupdate:false,
      editindex:null
      };
  }
  cheakdouble=()=>{
    let data=this.input.current.value;
  }
  addTask =()=>{
    let data =this.input.current.value;
    if(data){
    let newarr=[data,...this.state.task];
    this.setState({
      task:newarr
    });
    this.input.current.value="";
     }}
  deleteToDo = (e)=>{
    let newarr=this.state.task;
    newarr.splice(e.target.value,1);
    this.setState({
      task: newarr 
    })
    }
  editTask =(e)=>{
    this.input.current.value = this.state.task[e.target.value];
    this.input.current.focus();
    this.setState({isupdate:true,editindex:Number(e.target.value)})
}
  update=()=>{
    let data=this.input.current.value;
    if(data){
      let newarr=[...this.state.task];
      newarr[this.state.editindex]=data;
      this.setState({task:newarr,isupdate:false,editindex:null})
      this.input.current.value="";
    }}
  render(){
    return <> 
    <div id="div1">
      <input ref={this.input} type="text" /><button onClick={this.state.isupdate?this.update:this.addTask}> 
        {this.state.isupdate?"update":"add to do" } </button>
    </div >
    <div id="div2">
      {this.state.task.map((ele,index)=><Task 
      text={ele} key={index}
       delete={this.deleteToDo} 
       edit={this.editTask}
       update={this.update}
       index={index}/>)}
    </div>
    </>

    
   }


}
function Task(props){
  return <div id="div3">
    <p>{props.text}</p>
    <button onClick={props.edit} value={props.index}>edit</button>
    <button onClick={props.delete} value={props.index}>delete</button>
  </div>

}
export default App;