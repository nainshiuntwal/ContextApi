import React, { createContext, useState } from "react";

export const globalVar = createContext();

export default function ContextApi ({children}){
  const { Provider } = globalVar;

  const [count, setCount] = useState(30);
  const [userData, setUserData] = useState({
    userName: "Nainshi",
    empId: 30,
  });

  return (
    <Provider value={{ count, setCount, userData, setUserData }}>
      {children}
    </Provider>
  );
}