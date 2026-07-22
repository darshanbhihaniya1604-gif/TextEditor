import React ,{useState} from 'react'

export default function About(props) {

    // const [style , setStyle] = useState({
    //     color:'white',
    //     backgroundColor:'black',
    //     border:'2 px solid white'
    // })

    let style = {
      color: props.mode === 'dark' ? 'white' : '#15446ad8',
      backgroundColor : props.mode === 'dark' ? '#15446ad8' : 'white',
      border : '2 px solid',
      borderColor : props.mode === 'dark' ? 'white' : '#15446ad8'
    }

  return (

    <div className = "container" style={style}>
        <h1>About Us</h1>
      <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button" style={style} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        Analyse the text
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={style}>
        Textutils gives you a way to analyze your text quickly and effeciently
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={style} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        Free to use
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        It is a free character counter tool that providees instant character count & word count statictics 
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={style} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        Browser Compatible
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        This word counter software works in any tab browsers 
      </div>
    </div>
  </div>
</div>
    </div>
  )
}
