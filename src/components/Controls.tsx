import React from "react";

const Controls: React.FC = () => {
  return (
    <div className="controls">
      <button className="btn btn-primary">
        <i className="fas fa-plus"></i> New Test
      </button>
      <button className="btn btn-danger">
        <i className="fas fa-exclamation-triangle"></i> Emergency Stop
      </button>
    </div>
  );
};

export default Controls;
