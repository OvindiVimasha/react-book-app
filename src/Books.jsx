function Books() {

    const Book1 = "People we meet on vacation";
    const Book2 = "Night Circus";
    
    return (
        <ul>
            <li>Harry Potter</li>
            <li>{Book1}</li>
            <li>{Book2.toUpperCase()}</li>
        </ul>
    )
}
export default Books