
import React from "react";
import ReactDom from "react-dom";
import{ BrowserRouter,Routes,Route,NavLink,Link} from "react-router-dom";
import AddQuestion from "./AddQuestion";
import ViewQuestion from "./ViewQuestion";
import AttendExam from "./AttebdExam";

class App extends React.Component{

constructor(props){
  super(props);
  this.state={
    questionBank:[]
  }
}

createQuestionBank=(question)=>{
  this.setState({questionBank:[...this.state.questionBank,question]})
}

showQuesBank=()=>{
  console.log(this.state.questionBank);
}

  render(){
    return  <>
    <div className="container mt-3 p-5 bg-dark text-white">
      <BrowserRouter>

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark m-2 p-2">
  <a className="navbar-brand" href="#">Exam App</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav mr-auto">
      <li className="nav-item active">
        <NavLink className="nav-link" to="/"> Add Question </NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/viewquestion">View Question</NavLink>
      </li>
     
      <li className="nav-item">
        <NavLink className="nav-link" to="/attendexam">Attend Exam</NavLink>
      </li>
    </ul>
    <form className="form-inline my-2 my-lg-0">
      <input className="form-control mr-sm-2" type="button" value="Show Question Bank" onClick={this.showQuesBank}/>
      </form>
  </div>
</nav>

        <Routes>
          <Route path="/" element={<AddQuestion getQuestion={this.createQuestionBank}/>} />
          <Route path="/viewquestion" element={<ViewQuestion quesList={this.state.questionBank}/>} />
          <Route path="/attendexam" element={<AttendExam quesList={this.state.questionBank}/>} />

        </Routes>
      </BrowserRouter>
      </div>
    </>
  }
}

export default App;

