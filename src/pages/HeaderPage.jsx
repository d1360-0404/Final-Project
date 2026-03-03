import { NavLink } from "react-router"

function HeaderPage({title}){

  return(
    <>
    <h1>{title}</h1>
    <NavLink to={"/"}>Home </NavLink>
    <NavLink to={"/about"}>About</NavLink>
    </>
  )
}

export default HeaderPage