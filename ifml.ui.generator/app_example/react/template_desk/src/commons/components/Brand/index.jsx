import React from 'react'
import { Link } from "react-router";

const Brand = ({ onCLick }) => {
  return (
    <Link
      to={'/'}
      onClick={onCLick}
      className="btn btn-ghost normal-case text-xl"
    >
      BisaKita
    </Link>
  )
}

export default Brand
