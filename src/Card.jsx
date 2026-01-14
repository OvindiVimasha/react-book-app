import book from "./assets/book.jpg"

function Card(){
    return(
        <div className="card">
            <img className="card-image" src={book} alt="book"></img>
            <h2>People we meet on vacation</h2>
            <p>This is a really interesting romcom novel by Emily Henry</p>
        </div>
    );
}
export default Card