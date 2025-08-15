import React from "react";

class UserClass extends React.Component {
  render() {
    return (
      <div>
        <div className="user-card">
          <h2>Name: Anshika</h2>
          <h3>Location: Bhiwani</h3>
          <h4>Contact: anshikarakheja1@gmail.com</h4>
        </div>

        <div className="user-card">
          <h2>Name: Muskan</h2>
          <h3>Location: Bhiwani</h3>
          <h4>Contact: mm8280324@gmail.com</h4>
        </div>
      </div>
    );
  }
}

export default UserClass;
