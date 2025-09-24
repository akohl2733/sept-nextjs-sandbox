import React from "react";
import styles from './Sandbox.module.css';

export default function Sandbox1(){
    return (
        <div className={styles.container}>
            <div className={styles.test}>
                <div className={styles.test2}>
                    <div>Testing</div>
                    <div>Succeeding</div>
                </div>
            </div>
            <div className={styles.texter}>
                <p>This is a big thing of text that I want to write. Today I had a really good day on the frontend pieces. 
                    I learned a lot about JavaScript and learned some React stuff. 
                    I didn't think that I was going to be able to pick back up on React after all this time, but I remembered the stuff</p>
            </div>
            <div className={styles.texter}>
                Yaping about more bs here/
            </div>
        </div>
    )
}