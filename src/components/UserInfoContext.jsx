import React, { createContext, useState } from "react";


const InfoContext = createContext(null);

const UserInfoContext = ({children}) => {

  const [userInfo, setUserInfo] = useState({
    name: "Rohit verma",
    age: 26,
    city: "Ghazipur",
  });
  

  return (
    <InfoContext.Provider value={{userInfo,setUserInfo}}>
      {children}
    </InfoContext.Provider>
  );
};

export default UserInfoContext;
export {InfoContext}
