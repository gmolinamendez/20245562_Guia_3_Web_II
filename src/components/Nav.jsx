export const Nav = ({children}) => {
    return (
        <nav className="nav-bar">
            {children}
        </nav>
    )
}

export function Logo(){
    return(
        <div className="logo">
            <span role="img">🍿</span>
            <h1>GMO's Movie List</h1>
        </div>
    )
}

export function Search({query, setQuery}){
    return(
        <input
        className="search"
        type="text"
        placeholder="Search Movies"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        />
    )
}

export function NumResults({movies}){
    return(
        <p className="num-results">
            Found <strong>{movies.length}</strong> results
        </p>
    )
}