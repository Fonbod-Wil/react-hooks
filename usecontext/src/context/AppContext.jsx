import { createContext} from 'react'

 export const AppContext = createContext();

const AppcontextProvider = (props) => {

    const phone = "9876543210";
    const name = "Praveen Kumar";

    return (
        <AppContext.Provider value={{phone,name}}>
            {props.children}

        </AppContext.Provider>
    )
}
 export default AppcontextProvider