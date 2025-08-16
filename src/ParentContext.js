import React, { createContext } from "react";
import ChildContext from "./ChildContext";

export const ExampleContext = createContext();

export default function ParentContext() {
    const data = ["Sandip", "Anukram", "Akshat", "Kaustav", "Utkarsh"];
    return (
        <div>
            <h1>Parent Component</h1>
        <ExampleContext.Provider value={data}>
            <ChildContext />
        </ExampleContext.Provider>
        </div>
    )
}