import React from "react";
import ReactDom from "react-dom";
import { NavLink } from "react-router-dom";

class ViewQuestion extends React.Component{

    constructor(props){
        super(props)
    }

    render(){ 
        return <>
       <table className="table table-striped mt-5">
            <thead>
            <tr>
                <th>SRNO</th>
                <th>Question</th>
                <th>Option 1</th>
                <th>Option 2</th>
                <th>Option 3</th>
                <th>Option 4</th>
                <th>Answer</th>
                <th>Delete</th>
                <th>Update</th>
            </tr>
            </thead>
            <tbody>
                {
                    this.props .quesList.map((item,index)=><tr>
                        <td>{index+1}</td>
                        <td>{item.name}</td>
                        <td>{item.optionFirst}</td>
                        <td>{item.optionSecond}</td>
                        <td>{item.optionThird}</td>
                        <td>{item.optionFourth}</td>
                        <td>{item.correctOption}</td>
                        <td><NavLink to=''> DELETE </NavLink></td>
                        <td><NavLink to=''> UPDATE </NavLink></td>
                    </tr>)
                }
            </tbody>
       </table>

        </>
    }
}

export default ViewQuestion;





