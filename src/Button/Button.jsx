//Module css
import styles from './Button.module.css';

function Button() {
    return (
       <button className={styles.button}>Click Me!</button>
    );
}
export default Button;


/* external css
function Button() {
    const styles = {
        background-color: #4CAF50;
        border: none;
        color: white;
        padding: 10px 20px;
        text-align: center;
        text-decoration: none;
        display: inline-block;
        font-size: 16px;
        margin: 4px 2px;
        cursor: pointer;
        border-radius: 5px;
    }
    return (
       <button className={styles.button}>Click Me!</button>
    );
}
export default Button;

Inline css
function Button() {
    const styles = {
        backgroundColor: "#4CAF50",
        border: "none",
        color: "white",
        padding: "10px 20px",
        textAlign: "center",
        textDecoration: "none",
        display: "inline-block",
        fontSize: 16,
        margin: "4px 2px",
        cursor: "pointer",
        borderRadius: 5,
    }
    return (
       <button className={styles.button}>Click Me!</button>
    );
}
export default Button;

*/
