import React from 'react';
import './components.css';
// import {Link} from 'react-router-dom';


export default function Navbar(props) {
    
    const paletr = ()=>{
        document.body.style.backgroundColor = 'rgba(48, 3, 3, 1)';
        document.body.style.color = 'white';
        props.setPmode("danger");
    }
    const paletb = ()=>{
        document.body.style.backgroundColor = 'rgba(4, 3, 56, 1)';
        document.body.style.color = 'white';
        props.setPmode("primary");
    }
    const paletg = ()=>{
        document.body.style.backgroundColor = 'rgba(3, 43, 11, 1)';
        document.body.style.color = 'white';
        props.setPmode("success");
    }
    return(
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
        <div className="container-fluid">
            <a className="navbar-brand" href="#">{props.title}</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Home</a>
                </li>
                {/* <li className="nav-item">
                <a className="nav-link" href="/About">{props.aboutText}</a>
                </li> */}

            </ul>
            <form className="d-flex" role="search">
                {props.mode==="dark" && (<div className="palet d-flex algn-items-center gap-2 mx-3">
                    <div className="form-check paletr" style={{backgroundColor:"rgba(67, 4, 4, 1)"}} onClick={paletr}></div>
                    <div className="form-check paletb" style={{backgroundColor:"rgba(4, 3, 56, 1)"}} onClick={paletb}></div>
                    <div className="form-check paletg" style={{backgroundColor:"rgba(3, 55, 13, 1)"}} onClick={paletg}></div>
                </div>)}
                {/* <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/> */}
                <div className={`form-check form-switch text-${props.mode === 'light'?'dark':'light'}`}>
                <input className="form-check-input" onClick={props.togglemode} type="checkbox" role="switch" id="switchCheckDefault"/>
                <label className="form-check-label" htmlFor="switchCheckDefault">Dark Mode</label>
                </div>
            </form>
            </div>
        </div>
        </nav>
    )
}