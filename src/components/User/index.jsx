import React from 'react';
import { connect } from 'react-redux';
import styles from "./User.module.css"

function User({ name, status }) {


  return (
    <div className={styles.user_info}>
      <h2 className={styles.user_h2}>User Info</h2>
      <p className={styles.user_p}>Name: {name}</p>
      <p className={styles.user_p}>Status: {status}</p>

    </div>
  )
}
const mapStateToProps = (state) => {
  return {
    name: state.name,
    status: state.status,
  };
};

export default connect(mapStateToProps)(User);