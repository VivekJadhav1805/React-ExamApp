// import React from "react";
// import ReactDom from "react-dom";

// class AttendExam extends React.Component{

//     constructor(props){
//         super(props);
//         this.state={
//             count:0,
//             first:1,
//             second:2,
//             third:3,
//             fourth:4
//         }
//     }

//     nextQuestion=()=>{
//         if(this.state.count<this.props.quesList.length){
//             this.setState({count:this.state.count+1});
//         }
//     }

//     prevQuestion=()=>{
//         if(this.state.count>0){
//             this.setState({count:this.state.count-1});
//         }
//     }

//     submitExam = () => {
   
//       if (this.state.count[index] === q.correctOption) {
//         score++;
//       }
//     this.setState({count: this.state.score, showResult: true });
//   };


//     render(){
//         return <>
//         {
//         this.props.quesList.length==this.state.count? <h1>Exam Finished</h1>:this.props.quesList.length>0 &&
//         <ul className="list-group p-5">
        
//             <li className="list-group-item p-3 m-2">Question No:{this.state.count+1}</li>
//             <li className="list-group-item p-3 m-2">
//                 {this.props.quesList[this.state.count].name}</li>

//             <div >

//             <li className="list-group-item p-3 m-2">
//                 <input type="radio" name="opt" value={this.state.first} className="m-2" />
//                 {this.props.quesList[this.state.count].optionFirst}</li>

//             <li className="list-group-item p-3 m-2">
//                 <input type="radio" name="opt" value={this.state.second} className="m-2" />
//                 {this.props.quesList[this.state.count].optionSecond}</li>

//             <li className="list-group-item p-3 m-2">
//                 <input type="radio" name="opt" value={this.state.third} className="m-2" />
//                 {this.props.quesList[this.state.count].optionThird}</li>

//             <li className="list-group-item p-3 m-2">
//                 <input type="radio" name="opt" value={this.state.fourth} className="m-2" />
//                 {this.props.quesList[this.state.count].optionFourth}</li> 

//             </div>
        
//         </ul>  
//     }

//         <div className="form-group " style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
//             <input type="button" value='Previous' className="form-control m-2" 
//             style={{width:"300px", height:"40px"}} onClick={this.prevQuestion}/>

//             <input type="button" value='Next' className="form-control m-2" 
//             style={{width:"300px", height:"40px"}} onClick={this.nextQuestion} />

//             <input type="button" value='Submit' className="form-control m-2" 
//             style={{width:"300px", height:"40px"}} onClick={this.submitExam} />
//         </div> 
//         </>
//     }
// }

// export default AttendExam;




import React from "react";

class AttendExam extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      answers: {}, // store selected answers per question index
      score: 0,
      showResult: false
    };
  }

  nextQuestion = () => {
    if (this.state.count < this.props.quesList.length - 1) {
      this.setState({ count: this.state.count + 1 });
    }
  };

  prevQuestion = () => {
    if (this.state.count > 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };

  handleOptionChange = (event) => {
    const { count, answers } = this.state;
    const updatedAnswers = { ...answers, [count]: event.target.value };
    this.setState({ answers: updatedAnswers });
  };

  submitExam = () => {
    let score = 0;
    this.props.quesList.forEach((q, index) => {
      if (this.state.answers[index] === String(q.correctOption)) {
        score++;
      }
    });
    this.setState({ score, showResult: true });
  };

  render() {
    if (this.state.showResult) {
      return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h1>Exam Finished</h1>
          <h2>Your Score: {this.state.score} / {this.props.quesList.length}</h2>
        </div>
      );
    }

    return (
      <>
        {this.props.quesList.length > 0 && (
          <ul className="list-group p-5">
            <li className="list-group-item p-3 m-2"> Question No: {this.state.count + 1} </li>

            <li className="list-group-item p-3 m-2">
              {this.props.quesList[this.state.count].name}
            </li>

            <div>
              <li className="list-group-item p-3 m-2">
                <input type="radio" name={`opt-${this.state.count}`} value="1" checked={this.state.answers[this.state.count] === "1"}
                  onChange={this.handleOptionChange} className="m-2"/> {this.props.quesList[this.state.count].optionFirst}
              </li>

              <li className="list-group-item p-3 m-2">
                <input type="radio" name={`opt-${this.state.count}`} value="2" checked={this.state.answers[this.state.count] === "2"}
                  onChange={this.handleOptionChange} className="m-2"/> {this.props.quesList[this.state.count].optionSecond}
              </li>

              <li className="list-group-item p-3 m-2">
                <input type="radio" name={`opt-${this.state.count}`} value="3" checked={this.state.answers[this.state.count] === "3"}
                  onChange={this.handleOptionChange} className="m-2" /> {this.props.quesList[this.state.count].optionThird}
              </li>

              <li className="list-group-item p-3 m-2">
                <input type="radio" name={`opt-${this.state.count}`} value="4" checked={this.state.answers[this.state.count] === "4"}
                  onChange={this.handleOptionChange} className="m-2" /> {this.props.quesList[this.state.count].optionFourth}
              </li>

            </div>
          </ul>
        )}

        <div
          className="form-group"
          style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          <input
            type="button" value="Previous" className="form-control m-2" style={{ width: "300px", height: "40px" }}
            onClick={this.prevQuestion}/>

          <input
            type="button" value="Next" className="form-control m-2" style={{ width: "300px", height: "40px" }}
            onClick={this.nextQuestion} />

          <input type="button" value="Submit" className="form-control m-2" style={{ width: "300px", height: "40px" }}
            onClick={this.submitExam} />
        </div>
      </>
    );
  }
}

export default AttendExam;
