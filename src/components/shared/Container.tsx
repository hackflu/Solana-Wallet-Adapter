import type React from "react";

type ContainerProps = {
    classname?: string,
    children : React.ReactNode,
} & React.HTMLAttributes<HTMLDivElement>;
function Container({classname , children , ...props} : ContainerProps) {
    return ( 
        <div className="w-full container" {...props}>
            {children}
        </div>
     );
}

export default Container;