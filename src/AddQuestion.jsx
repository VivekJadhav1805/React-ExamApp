import React from "react";
import ReactDom from "react-dom";
class AddQuestion extends React.Component{

    constructor(props){
        super(props);
        this.state={
           
            name:"",
            optionFirst:"",
            optionSecond:"",
            optionThird:"",
            optionFourth:"",
            correctOption:0
        }
    }

    saveQuestion=()=>{
        this.props.getQuestion(this.state);
    }

    render(){
        return <>
            <div className="form-group m-4">
                <h1>Add New Question</h1>
            </div>

            <div className="form-group m-2">
                <input type="text" name="name" value={this.state.name} placeholder="Enter the Question" 
                className="form-control control" onChange={(e)=>this.setState({name:e.target.value})} />
            </div>

            <div className="form-group m-2">
                <input type="text" name="optionFirst" value={this.state.optionFirst} placeholder="Enter Option 1" 
                className="form-control control" onChange={(e)=>this.setState({optionFirst:e.target.value})}/>
            </div>

            <div className="form-group m-2">
                <input type="text" name="optionSecond" value={this.state.optionSecond} placeholder="Enter Option 2" 
                className="form-control control" onChange={(e)=>this.setState({optionSecond:e.target.value})} />
            </div>

            <div className="form-group m-2">
                <input type="text" name="optionThird" value={this.state.optionThird} placeholder="Enter Option 3" 
                className="form-control control" onChange={(e)=>this.setState({optionThird:e.target.value})} />
            </div>

            <div className="form-group m-2">
                <input type="text" name="optionFourth" value={this.state.optionFourth} placeholder="Enter Option 4" 
                className="form-control control" onChange={(e)=>this.setState({optionFourth:e.target.value})} />
            </div>

            <div className="form-group m-2">
                <select className="form-control" name="correctOption" onChange={(e)=>this.setState({correctOption:e.target.value})}>
                    <option>Select Correct Option </option> 
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>   
                </select> 
            </div>

            <div className="form-group m-2">
                <input type="button" name="s" value="Add Question"  className="form-control control" onClick={this.saveQuestion}/>
            </div>

         </>
    }
}

export default AddQuestion;