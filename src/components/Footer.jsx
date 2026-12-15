import "./Footer.css"

 function Footer(){

    const year = new Date().getFullYear()

    return(
        <footer className="site-footer">
            <p>
                <strong>My Learning Journal</strong>
            </p>

            <p>Copyright &copy; {year}</p>
        </footer>
    )
}

export default Footer