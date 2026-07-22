import React from 'react'
import { Link } from "react-router-dom";


export default function Navbar(props) {
  return (

    <nav className={`navbar navbar-expand-lg navbar-${props.green} navbar-${props.mode} bg-${props.green} bg-${props.mode}`}>

    <div className="container-fluid">
      <Link className="navbar-brand" to=" " color>{props.title}</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span></button>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to=" ">{props.Home}</Link>
        </li>

        <li className="nav-item mx-3">
          <Link className="nav-link active" aria-current="page" to="/about">{props.About}</Link>
        </li>
      </ul>

      <form className="d-flex" role="search">
        <input className="form-control me-2 mx-3" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit" >Search</button>
      </form>

    <div className="form-check form-switch mx-3">
      <input className="form-check-input" type="checkbox" onClick={props.toggleMode} id="flexSwitchCheckDefault"/>
      <label className={`form-check-label text-${props.mode === 'light' ? 'dark' : 'light'}`}  htmlFor="flexSwitchCheckDefault">Enable Dark Mode</label>
    </div>

    <div className="form-check form-switch mx-3 ">
      <input className="form-check-input" type="checkbox" onClick={props.toggleGreen} id="flexSwitchCheckDefault"/>
      <label className={`form-check-label text-${props.green === 'light' ? 'green' : 'light'}`}  htmlFor="flexSwitchCheckDefault">Enable Green Mode</label>
    </div>
    </div>
    </div>
</nav>
  );
}
