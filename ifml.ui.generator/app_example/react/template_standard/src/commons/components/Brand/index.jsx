import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";

const Brand = ({ onCLick, isMobileFirst }) => {
  const className =
    "btn-ghost normal-case text-xl" +
    (isMobileFirst ? " p-0 no-underline font-semibold" : " btn");

  return (
    <Link to={"/"} onClick={onCLick} className={className}>
      BisaKita
    </Link>
  );
};

Brand.propTypes = {
  onCLick: PropTypes.func.isRequired,
  isMobileFirst: PropTypes.bool.isRequired,
};

export default Brand;
